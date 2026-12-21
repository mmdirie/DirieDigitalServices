/* ==========================================================================
   PERSONAL PORTFOLIO JAVASCRIPT
   Clean, beginner-friendly Vanilla JavaScript (zero external libraries).
   Features:
   1. Mobile hamburger navigation menu (accessible & Escape-key support)
   2. Sticky header elevation & active section link highlighting
   3. Smooth scroll-to-top buttons (footer + floating)
   4. Service inquiry links that pre-fill the Contact form subject
   5. Subtle scroll-reveal animations with reduced-motion support
   6. Contact form validation with clear inline & banner feedback
   7. Automatic copyright year in the footer
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Enable progressive scroll-reveal styles once JavaScript runs
  document.documentElement.classList.add("js-ready");

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const floatingTopBtn = document.getElementById("floating-top-btn");
  const scrollTopButtons = document.querySelectorAll("[data-scroll-top]");
  const yearSpan = document.getElementById("current-year");

  /* ------------------------------------------------------------------------
     1. AUTOMATIC COPYRIGHT YEAR
     ------------------------------------------------------------------------ */
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. MOBILE HAMBURGER NAVIGATION MENU
     ------------------------------------------------------------------------ */
  function setMenuState(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    // Close the mobile menu when any navigation link or CTA is clicked
    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    // Close menu with Escape key for keyboard accessibility
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuState(false);
        navToggle.focus();
      }
    });

    // Reset menu cleanly when resizing back to desktop width
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. HEADER SHADOW, FLOATING BACK-TO-TOP & ACTIVE NAV LINK ON SCROLL
     ------------------------------------------------------------------------ */
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 140;
    let currentSectionId = sections[0] ? sections[0].id : "";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPosition) {
        currentSectionId = section.id;
      }
    });

    // Ensure "Contact" activates cleanly at the very bottom of the page
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom && sections.length > 0) {
      currentSectionId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  }

  function handleScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 16);
    }
    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle("is-visible", y > 420);
    }
    updateActiveNavLink();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     4. BACK-TO-TOP BUTTONS
     ------------------------------------------------------------------------ */
  scrollTopButtons.forEach((button) => {
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     5. PRE-FILL CONTACT SUBJECT WHEN CLICKING A SERVICE LINK
     ------------------------------------------------------------------------ */
  const serviceLinks = document.querySelectorAll("[data-service-subject]");
  const subjectInput = document.getElementById("subject");
  const fullNameInput = document.getElementById("full-name");

  serviceLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const chosenSubject = link.getAttribute("data-service-subject");
      if (subjectInput && chosenSubject) {
        subjectInput.value = chosenSubject;
        subjectInput.dispatchEvent(new Event("input"));
      }
      // Move focus gently after scrolling so users can start typing right away
      window.setTimeout(() => {
        if (fullNameInput) {
          fullNameInput.focus({ preventScroll: true });
        }
      }, 500);
    });
  });

  /* ------------------------------------------------------------------------
     6. SUBTLE SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. CONTACT FORM VALIDATION
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const charCounter = document.getElementById("char-counter");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showFieldError(input, message) {
    const errorEl = document.getElementById(`${input.id}-error`);
    if (errorEl) {
      errorEl.textContent = message;
    }
    input.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function showFormStatus(type, message) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = `form-status is-${type}`;
    formStatus.hidden = false;
  }

  function clearFormStatus() {
    if (!formStatus) return;
    formStatus.hidden = true;
    formStatus.textContent = "";
    formStatus.className = "form-status";
  }

  function validateField(input) {
    const value = input.value.trim();

    if (input.id === "full-name") {
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Full name must be at least 2 characters.";
      return "";
    }

    if (input.id === "email") {
      if (!value) return "Please enter your email address.";
      if (!emailPattern.test(value)) return "Please enter a valid email address (e.g. name@example.com).";
      return "";
    }

    if (input.id === "subject") {
      if (!value) return "Please enter a subject for your message.";
      if (value.length < 3) return "Subject must be at least 3 characters.";
      return "";
    }

    if (input.id === "message") {
      if (!value) return "Please enter your message.";
      if (value.length < 10) return "Message must be at least 10 characters.";
      return "";
    }

    return "";
  }

  function updateCharCounter() {
    if (!messageInput || !charCounter) return;
    const max = messageInput.getAttribute("maxlength") || 1000;
    charCounter.textContent = `${messageInput.value.length} / ${max}`;
  }

  if (contactForm && fullNameInput && emailInput && subjectInput && messageInput) {
    const fields = [fullNameInput, emailInput, subjectInput, messageInput];

    updateCharCounter();

    // Validate gently when a user leaves a field or corrects an error
    fields.forEach((field) => {
      field.addEventListener("blur", () => {
        if (field.value.trim().length > 0) {
          showFieldError(field, validateField(field));
        }
      });

      field.addEventListener("input", () => {
        if (field.classList.contains("has-error")) {
          showFieldError(field, validateField(field));
        }
        if (field === messageInput) {
          updateCharCounter();
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearFormStatus();

      let firstInvalidField = null;
      let hasErrors = false;

      fields.forEach((field) => {
        const errorMessage = validateField(field);
        showFieldError(field, errorMessage);
        if (errorMessage && !firstInvalidField) {
          firstInvalidField = field;
          hasErrors = true;
        }
      });

      if (hasErrors) {
        showFormStatus(
          "error",
          "Please fix the highlighted fields before sending your message."
        );
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      const senderName = fullNameInput.value.trim();

      // Static front-end confirmation (connect to a backend or form service to deliver emails)
      showFormStatus(
        "success",
        `Thank you, ${senderName}! Your message passed validation and is ready to send. Note: Connect this form to a backend endpoint (such as PHP, Laravel, or Formspree) to deliver live emails.`
      );

      contactForm.reset();
      updateCharCounter();
      fields.forEach((field) => showFieldError(field, ""));
    });
  }
});
