// Runs TH/EN language switcher checks against index.html in headless Chrome (Node 22+, no deps).
// Usage: node tests/i18n.test.mjs        (CHROME=/path/to/chrome, PAGE=file:///... to override)
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const page = process.env.PAGE ?? pathToFileURL(fileURLToPath(new URL("../index.html", import.meta.url))).href;

const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--remote-debugging-port=0",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "i18n-test-"))}`], { stdio: ["ignore", "ignore", "pipe"] });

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
  await onPage("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await onPage("Page.enable");
  await onPage("Runtime.enable");

  let loaded = once("Page.loadEventFired");
  await onPage("Page.navigate", { url: page });
  await loaded;

  const results = await evaluate(`(() => {
    const results = [];
    const check = (name, ok) => results.push((ok ? "PASS " : "FAIL ") + name);
    const { translations } = window.portfolioI18n;

    // 1. Dictionary key parity & DOM key coverage
    const usedKeys = new Set([
      ...[...document.querySelectorAll("[data-i18n]")].map((el) => el.dataset.i18n),
      ...[...document.querySelectorAll("[data-i18n-title]")].map((el) => el.dataset.i18nTitle).filter(Boolean),
      ...[...document.querySelectorAll("[data-i18n-placeholder]")].map((el) => el.dataset.i18nPlaceholder),
      ...[...document.querySelectorAll("[data-i18n-aria]")].map((el) => el.dataset.i18nAria),
      ...[...document.querySelectorAll("[data-project-desc-key]")].map((el) => el.dataset.projectDescKey),
      ...[...document.querySelectorAll("[data-project-url-label-key]")].map((el) => el.dataset.projectUrlLabelKey)
    ]);
    const missingEn = [...usedKeys].filter((k) => !Object.prototype.hasOwnProperty.call(translations.en, k));
    const missingTh = [...usedKeys].filter((k) => !Object.prototype.hasOwnProperty.call(translations.th, k));
    check("all DOM i18n keys exist in EN & TH dictionaries", missingEn.length === 0 && missingTh.length === 0);

    const sidebarName = () => document.querySelector(".sidebar .name").textContent.replace(/\\s+/g, " ").trim();
    const surnameOnNewLine = () => {
      const first = document.querySelector('[data-i18n="sidebar.firstName"]').getBoundingClientRect();
      const last = document.querySelector(".sidebar .name-last").getBoundingClientRect();
      return last.top > first.top;
    };

    // 2. Default EN state
    const enBtn = document.querySelector('[data-lang-btn="en"]');
    const thBtn = document.querySelector('[data-lang-btn="th"]');
    check("defaults to EN with surname on second line", document.documentElement.lang === "en"
      && enBtn.classList.contains("active")
      && sidebarName() === "Phongsathorn Lansettha"
      && surnameOnNewLine());

    // 3. Switch to TH
    thBtn.click();
    check("toggle to TH updates html lang, title, sidebar name on 2 lines", document.documentElement.lang === "th"
      && thBtn.classList.contains("active")
      && !enBtn.classList.contains("active")
      && sidebarName() === "พงษ์ศธร หลานเศรษฐา"
      && surnameOnNewLine()
      && document.title.includes("พงษ์ศธร หลานเศรษฐา"));

    // 4. Tab navigation works in TH mode
    const navByTarget = (target) => document.querySelector('[data-nav-link][data-nav-target="' + target + '"]');
    navByTarget("resume").click();
    const resumeOk = document.querySelector("article.active").dataset.page === "resume"
      && document.querySelector("article.resume .article-title").textContent.trim() === "ประวัติย่อ";
    navByTarget("portfolio").click();
    const portfolioOk = document.querySelector("article.active").dataset.page === "portfolio"
      && document.querySelector("article.portfolio .article-title").textContent.trim() === "ผลงาน";
    check("tab navigation works in TH mode", resumeOk && portfolioOk);

    // 5. Portfolio filters work in TH mode (desktop + mobile select + label sync on lang switch)
    const appBtn = document.querySelector('[data-filter-btn][data-filter-value="applications"]');
    const allBtn = document.querySelector('[data-filter-btn][data-filter-value="all"]');
    const visibleProjects = () => [...document.querySelectorAll("[data-filter-item].active")].length;
    appBtn.click();
    const appCount = visibleProjects();
    const selectLabelTh = document.querySelector("[data-selecct-value]").textContent.trim();
    enBtn.click();
    const selectLabelEn = document.querySelector("[data-selecct-value]").textContent.trim();
    thBtn.click();
    allBtn.click();
    const allCount = visibleProjects();
    check("portfolio filter works in TH and syncs dropdown label across languages",
      appCount === 1 && allCount === 4 && selectLabelTh === "แอปพลิเคชัน" && selectLabelEn === "Applications");

    // 6. Project lightbox renders TH description & CTA link
    const firstProject = document.querySelector("[data-project-item]");
    firstProject.click();
    const modalTextTh = document.querySelector("[data-modal-text]").textContent;
    const modalLinkTh = document.querySelector(".modal-project-link")?.textContent.trim();
    document.querySelector("[data-modal-close-btn]").click();
    check("project modal shows TH description and CTA", modalTextTh.includes("โซเชียลมีเดีย") && modalLinkTh === "เยี่ยมชม Postkub");

    // 7. Contact form validation shows TH errors and live-updates on EN toggle
    navByTarget("contact").click();
    document.querySelector("[data-form-btn]").click();
    const errTh = document.querySelector('[data-form-error="fullname"]').textContent.trim();
    enBtn.click();
    const errEn = document.querySelector('[data-form-error="fullname"]').textContent.trim();
    check("contact form validation errors localize and live-update",
      errTh === "กรุณากรอกชื่อ-นามสกุล" && errEn === "Please enter your full name.");

    return results;
  })()`);

  // 8. Query param ?lang=th initializes in Thai directly
  loaded = once("Page.loadEventFired");
  await onPage("Page.navigate", { url: `${page}?lang=th` });
  await loaded;
  const queryLangOk = await evaluate(`document.documentElement.lang === "th" && document.querySelector(".sidebar .name").textContent.replace(/\\s+/g, " ").trim() === "พงษ์ศธร หลานเศรษฐา"`);
  results.push(`${queryLangOk ? "PASS" : "FAIL"} ?lang=th initializes in TH`);

  results.push(`${runtimeErrors.length === 0 ? "PASS" : "FAIL"} no runtime errors (${runtimeErrors.length})`);
  console.log(results.join("\n"));
  process.exitCode = results.some((line) => line.startsWith("FAIL")) ? 1 : 0;
} finally {
  ws.close();
  chrome.kill();
}
