"use strict";

const appSections = Array.from(document.querySelectorAll("main .section[id]"));
const navLinks = Array.from(document.querySelectorAll(".primary-nav a[href^=\"#\"]"));
const yearEl = document.getElementById("year");
const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

function setActiveView(sectionId) {
  appSections.forEach((section) => {
    const isActive = section.id === sectionId;
    section.classList.toggle("is-active", isActive);
    section.setAttribute("aria-hidden", isActive ? "false" : "true");
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === "#" + sectionId;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function resolveSectionFromHash() {
  const hash = window.location.hash.replace("#", "").trim();
  if (!hash) {
    return "home";
  }

  const matched = appSections.find((section) => section.id === hash);
  return matched ? matched.id : "home";
}

if (appSections.length > 0) {
  document.documentElement.classList.add("app-tabs");

  const initialSectionId = resolveSectionFromHash();
  setActiveView(initialSectionId);

  if (window.location.hash.replace("#", "").trim() !== initialSectionId) {
    window.history.replaceState(null, "", "#" + initialSectionId);
  }

  window.addEventListener("hashchange", () => {
    setActiveView(resolveSectionFromHash());
  });
}

if (contactForm && contactFeedback) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const messageInput = document.getElementById("contact-message");
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    // Clear previous feedback
    contactFeedback.textContent = "";
    contactFeedback.className = "contact-feedback";

    if (!name || !email || !message) {
      contactFeedback.textContent = "กรุณากรอกชื่อ อีเมล และความต้องการก่อนส่ง";
      contactFeedback.classList.add("error");
      return;
    }

    // Show loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "กำลังส่ง...";
    submitBtn.disabled = true;

    try {
      const formData = new FormData(contactForm);
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        contactFeedback.textContent = "✓ ส่งข้อความสำเร็จ! เราจะติดต่อกลับภายใน 1 วันทำการ";
        contactFeedback.classList.add("success");
        contactForm.reset();
      } else {
        throw new Error(result.message || "Something went wrong");
      }
    } catch (err) {
      contactFeedback.textContent = "ส่งไม่สำเร็จ กรุณาลองใหม่ หรือติดต่อที่ hello@datacooking.net";
      contactFeedback.classList.add("error");
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}
