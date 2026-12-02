// Runs the Awards & Activities checks against index.html in headless Chrome (Node 22+, no deps).
// Usage: node tests/awards.test.mjs        (CHROME=/path/to/chrome, PAGE=file:///... to override)
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const page = process.env.PAGE ?? pathToFileURL(fileURLToPath(new URL("../index.html", import.meta.url))).href;

const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--remote-debugging-port=0",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "awards-test-"))}`], { stdio: ["ignore", "ignore", "pipe"] });

const wsUrl = await new Promise((resolve, reject) => {
  let log = "";
  chrome.stderr.on("data", (chunk) => {
    log += chunk;
    const match = log.match(/DevTools listening on (ws:\/\/\S+)/);
    if (match) resolve(match[1]);
  });
  chrome.on("exit", (code) => reject(new Error(`Chrome exited early (${code})`)));
});

const ws = new WebSocket(wsUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });

let nextId = 0;
const waiting = new Map();
const listeners = new Map();
const runtimeErrors = [];
ws.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === "Runtime.exceptionThrown") runtimeErrors.push(message.params.exceptionDetails.text);
  const settle = waiting.get(message.id);
  if (settle) { waiting.delete(message.id); settle(message); }
  listeners.get(`${message.sessionId}:${message.method}`)?.forEach((resolve) => resolve(message.params));
};

const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
  const id = ++nextId;
  waiting.set(id, (message) => (message.error ? reject(new Error(`${method}: ${message.error.message}`)) : resolve(message.result)));
  ws.send(JSON.stringify({ id, method, params, sessionId }));
});

const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const onPage = (method, params) => send(method, params, sessionId);
const once = (method) => new Promise((resolve) => {
  const key = `${sessionId}:${method}`;
  listeners.set(key, [...(listeners.get(key) ?? []), resolve]);
});

const evaluate = async (expression) => {
  const { result, exceptionDetails } = await onPage("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
  return result.value;
};

try {
  // tall viewport so every lazy image is requested
  await onPage("Emulation.setDeviceMetricsOverride", { width: 1280, height: 3200, deviceScaleFactor: 1, mobile: false });
  await onPage("Page.enable");
  await onPage("Runtime.enable");
  const loaded = once("Page.loadEventFired");
  await onPage("Page.navigate", { url: page });
  await loaded;

  // wait until every award image has loaded or failed
  await evaluate(`new Promise((resolve) => {
    const imgs = [...document.querySelectorAll(".awards-figure img")];
    const started = Date.now();
    const wait = () => (imgs.every((img) => img.complete) || Date.now() - started > 3000
      ? setTimeout(resolve, 200) : setTimeout(wait, 50));
    wait();
  })`);

  const results = await evaluate(`(() => {
    const results = [];
    const check = (name, ok) => results.push((ok ? "PASS " : "FAIL ") + name);
    const cards = [...document.querySelectorAll("[data-testimonials-item]")];
    const modal = document.querySelector("[data-modal-container]");
    const modalFigure = document.querySelector(".awards-modal-figure");
    const title = () => document.querySelector("[data-modal-title]").textContent.trim();
    const cardTitle = (card) => card.querySelector("[data-testimonials-title]").textContent.trim();
    const isMissing = (card) => {
      const img = card.querySelector("img");
      return img.complete && img.naturalWidth === 0;
    };
    const press = (target, key) => target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

    check("6 award cards", cards.length === 6);

    check("image fallback matches file state", cards.every((card) =>
      card.querySelector("figure").classList.contains("no-image") === isMissing(card)));

    cards[0].click();
    check("click opens lightbox with that award", modal.classList.contains("active") && title() === cardTitle(cards[0]));
    check("lightbox image follows the card", modalFigure.classList.contains("no-image") === isMissing(cards[0])
      && (isMissing(cards[0]) || document.querySelector("[data-modal-img]").src === cards[0].querySelector("img").src));

    press(document, "Escape");
    check("Escape closes lightbox", !modal.classList.contains("active"));

    press(cards[1], "Enter");
    check("Enter opens lightbox", modal.classList.contains("active") && title() === cardTitle(cards[1]));
    press(document, "Escape");

    press(cards[2], " ");
    check("Space opens lightbox", modal.classList.contains("active") && title() === cardTitle(cards[2]));
    document.querySelector("[data-modal-close-btn]").click();
    check("close button closes lightbox", !modal.classList.contains("active"));

    // gallery on cards that list several images
    const slides = JSON.parse(cards[0].dataset.awardImages ?? "[]");
    const count = () => document.querySelector("[data-modal-count]").textContent.trim();
    cards[0].click();
    const startOk = count() === "1 / " + slides.length && modalFigure.classList.contains("has-gallery");
    document.querySelector("[data-modal-next]").click();
    const nextOk = count() === "2 / " + slides.length;
    press(document, "ArrowRight");
    const rightOk = count() === "3 / " + slides.length;
    document.querySelector("[data-modal-prev]").click();
    document.querySelector("[data-modal-prev]").click();
    press(document, "ArrowLeft");
    const wrapOk = count() === slides.length + " / " + slides.length;
    press(document, "Escape");
    check("gallery: next button, arrow keys, wraps around", slides.length > 1 && startOk && nextOk && rightOk && wrapOk);

    // a card that lists a single image must not show the arrows
    const single = cards[cards.length - 1];
    const savedGallery = single.dataset.awardImages;
    delete single.dataset.awardImages;
    single.click();
    check("card without a gallery hides the arrows", !modalFigure.classList.contains("has-gallery"));
    if (savedGallery) single.dataset.awardImages = savedGallery;
    press(document, "Escape");

    // certificate placeholders: fallback icon + lightbox
    const certs = [...document.querySelectorAll("[data-cert-item]")];
    check("9 certificate cards", certs.length === 9);
    check("certificate fallback matches file state", certs.every((c) =>
      c.querySelector("figure").classList.contains("no-image") === isMissing(c)));
    certs[0].click();
    check("certificate opens lightbox", modal.classList.contains("active") && title() === cardTitle(certs[0]));
    press(document, "Escape");

    // portfolio project cards: switch to Portfolio tab and verify modal is actually visible
    const links = [...document.querySelectorAll("[data-nav-link]")];
    links.find((l) => l.textContent.trim().toLowerCase() === "portfolio").click();
    const projects = [...document.querySelectorAll("[data-project-item]")];
    check("4 project cards", projects.length === 4);
    projects[0].click();
    check("project opens visible lightbox with title", modal.classList.contains("active")
      && modal.getBoundingClientRect().width > 0
      && title() === projects[0].querySelector(".project-title").textContent.trim());
    press(document, "Escape");

    links.at(-1).click();
    links.at(-1).click();
    check("page navigation still works", document.querySelector("article.active").dataset.page === "contact"
      && links.at(-1).classList.contains("active"));

    return results;
  })()`);

  results.push(`${runtimeErrors.length === 0 ? "PASS" : "FAIL"} no runtime errors (${runtimeErrors.length})`);
  console.log(results.join("\n"));
  process.exitCode = results.some((line) => line.startsWith("FAIL")) ? 1 : 0;
} finally {
  ws.close();
  chrome.kill();
}
