'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials / awards / certificates / projects modal variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item], [data-cert-item], [data-project-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// award gallery variables
const modalFigure = document.querySelector(".awards-modal-figure");
const modalPrevBtn = document.querySelector("[data-modal-prev]");
const modalNextBtn = document.querySelector("[data-modal-next]");
const modalCount = document.querySelector("[data-modal-count]");

let gallery = [];
let galleryIndex = 0;

const showGalleryImage = function () {
  modalFigure.classList.toggle("no-image", gallery.length === 0);
  modalFigure.classList.toggle("has-gallery", gallery.length > 1);

  if (gallery.length > 0) {
    modalImg.src = gallery[galleryIndex];
    modalCount.textContent = (galleryIndex + 1) + " / " + gallery.length;
  }

}

const stepGallery = function (step) {

  if (gallery.length < 2) return;

  galleryIndex = (galleryIndex + step + gallery.length) % gallery.length;
  showGalleryImage();

}

// hide the figure while a gallery image cannot load
modalImg.addEventListener("load", function () { modalFigure.classList.remove("no-image"); });
modalImg.addEventListener("error", function () { modalFigure.classList.add("no-image"); });

modalPrevBtn.addEventListener("click", function () { stepGallery(-1); });
modalNextBtn.addEventListener("click", function () { stepGallery(1); });

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function (e) {

    e.preventDefault();

    // gallery: every image listed on the card, or the card image alone
    const cardImg = this.querySelector("[data-testimonials-avatar]");
    const rawGallery = this.dataset.awardImages ?? this.dataset.galleryImages;

    gallery = rawGallery ? JSON.parse(rawGallery)
      : (cardImg.naturalWidth > 0 ? [cardImg.getAttribute("src")] : []);
    galleryIndex = 0;

    modalImg.alt = cardImg.alt;
    showGalleryImage();
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title], .project-title").innerHTML;

    const textEl = this.querySelector("[data-testimonials-text]");
    if (textEl) {
      modalText.innerHTML = textEl.innerHTML;
    } else {
      modalText.textContent = "";
      if (this.dataset.projectDesc) {
        const p = document.createElement("p");
        p.textContent = this.dataset.projectDesc;
        modalText.appendChild(p);
      }
      if (this.dataset.projectUrl) {
        const link = document.createElement("a");
        link.className = "modal-project-link";
        link.href = this.dataset.projectUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = this.dataset.projectUrlLabel || this.dataset.projectUrl;
        modalText.appendChild(link);
      }
    }

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// add keyboard event (Enter / Space) to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("keydown", function (e) {

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      this.click();
    }

  });

}

// close modal with Escape key, browse the gallery with arrow keys
document.addEventListener("keydown", function (e) {

  if (!modalContainer.classList.contains("active")) return;

  if (e.key === "Escape") {
    testimonialsModalFunc();
  } else if (e.key === "ArrowLeft") {
    stepGallery(-1);
  } else if (e.key === "ArrowRight") {
    stepGallery(1);
  }

});



// award, certificate, and project images: show the icon fallback until the image file exists
const awardImgs = document.querySelectorAll(".awards-figure img, .project-img img");

for (let i = 0; i < awardImgs.length; i++) {

  awardImgs[i].addEventListener("error", function () { this.parentElement.classList.add("no-image"); });

  if (awardImgs[i].complete && awardImgs[i].naturalWidth === 0) {
    awardImgs[i].parentElement.classList.add("no-image");
  }

}



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");

const formErrorMessages = {
  fullname: "Please enter your full name.",
  email: "Please enter your email address.",
  emailInvalid: "Please enter a valid email address.",
  message: "Please enter your message."
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateFormField = function (input) {
  const value = input.value.trim();
  const errorEl = form?.querySelector(`[data-form-error="${input.name}"]`);
  let errorMessage = "";

  if (!value) {
    errorMessage = formErrorMessages[input.name] || "This field is required.";
  } else if (input.type === "email" && (!input.checkValidity() || !emailPattern.test(value))) {
    errorMessage = formErrorMessages.emailInvalid;
  }

  input.classList.toggle("is-invalid", Boolean(errorMessage));
  input.setAttribute("aria-invalid", errorMessage ? "true" : "false");
  if (errorEl) errorEl.textContent = errorMessage;

  return !errorMessage;
};

for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (this.classList.contains("is-invalid")) {
      validateFormField(this);
    }
  });
}

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;
    for (let i = 0; i < formInputs.length; i++) {
      if (!validateFormField(formInputs[i]) && !firstInvalid) {
        firstInvalid = formInputs[i];
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const fullname = String(data.get("fullname") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `Portfolio Contact from ${fullname}`;
    const body = `Name: ${fullname}\nEmail: ${email}\n\n${message}`;
    const recipient = "phongsathornlan@gmail.com";

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}