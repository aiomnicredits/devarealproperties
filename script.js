/* ==========================================================================
   Deva Real Properties — Client-side Interactions
   - Sticky header shadow state
   - Mobile navigation drawer toggle
   - Active nav highlight
   - Home media gallery filter tabs (All / Facebook Ads / Site Videos / Reels)
   - Video & Facebook Ad preview modal (ready to drop in real MP4/YouTube/FB embeds)
   - Projects page gallery thumbnail switcher
   - Contact inquiry form validation & Thank You state
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Sticky Header Scroll Shadow */
  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeaderShadow = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    updateHeaderShadow();
    window.addEventListener("scroll", updateHeaderShadow, { passive: true });
  }

  /* 2. Mobile Navigation Toggle */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMobile = document.querySelector("[data-nav-mobile]");
  if (navToggle && navMobile) {
    const setMenu = (open) => {
      navMobile.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navMobile.classList.contains("is-open");
      setMenu(!isOpen);
    });

    navMobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMobile.classList.contains("is-open")) {
        setMenu(false);
        navToggle.focus();
      }
    });
  }

  /* 3. Media Showcase Filter Tabs (Home Page) */
  const filterButtons = document.querySelectorAll("[data-media-filter]");
  const mediaCards = document.querySelectorAll("[data-media-category]");
  const reelsSection = document.querySelector("[data-reels-group]");
  const wideGrid = document.querySelector("[data-wide-group]");

  if (filterButtons.length && mediaCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-media-filter");

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        let wideVisible = 0;
        let reelVisible = 0;

        mediaCards.forEach((card) => {
          const category = card.getAttribute("data-media-category");
          const show = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !show);

          if (show) {
            if (card.closest("[data-reels-group]")) reelVisible++;
            if (card.closest("[data-wide-group]")) wideVisible++;
          }
        });

        if (wideGrid) {
          wideGrid.style.display = wideVisible > 0 ? "" : "none";
        }
        if (reelsSection) {
          reelsSection.style.display = reelVisible > 0 ? "" : "none";
        }
      });
    });
  }

  /* 4. Video & Facebook Ad Preview Modal */
  const modal = document.getElementById("mediaModal");
  if (modal) {
    const dialog = modal.querySelector(".media-modal-dialog");
    const stageImg = modal.querySelector("[data-modal-img]");
    const badge = modal.querySelector("[data-modal-badge]");
    const titleEl = modal.querySelector("[data-modal-title]");
    const captionEl = modal.querySelector("[data-modal-caption]");
    const closeBtns = modal.querySelectorAll("[data-modal-close]");
    let lastFocused = null;

    const openModal = (trigger) => {
      lastFocused = trigger;
      const src = trigger.getAttribute("data-video-thumb") || "";
      const title = trigger.getAttribute("data-video-title") || "Property Tour Preview";
      const type = trigger.getAttribute("data-video-type") || "Site Video Slot";
      const caption = trigger.getAttribute("data-video-caption") || "";
      const isVertical = trigger.getAttribute("data-video-orient") === "vertical";

      dialog.classList.toggle("is-vertical", isVertical);
      if (stageImg && src) {
        stageImg.src = src;
        stageImg.alt = title;
      }
      if (badge) badge.textContent = type;
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      const closeBtn = modal.querySelector(".media-modal-close");
      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocused) lastFocused.focus();
    };

    document.querySelectorAll("[data-open-media]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn));
    });

    closeBtns.forEach((btn) => btn.addEventListener("click", closeModal));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  /* 5. Projects Page Gallery Switcher */
  const galleryMain = document.querySelector("[data-gallery-main]");
  const galleryThumbs = document.querySelectorAll("[data-gallery-thumb]");
  if (galleryMain && galleryThumbs.length) {
    galleryThumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const nextSrc = thumb.getAttribute("data-full-src");
        const nextAlt = thumb.getAttribute("data-full-alt");
        if (!nextSrc) return;

        galleryMain.style.opacity = "0.35";
        setTimeout(() => {
          galleryMain.src = nextSrc;
          if (nextAlt) galleryMain.alt = nextAlt;
          galleryMain.style.opacity = "1";
        }, 120);

        galleryThumbs.forEach((t) => {
          const active = t === thumb;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  /* 6. Contact Inquiry Form Validation & Submission Flow */
  const inquiryForm = document.getElementById("inquiryForm");
  const thankYouPanel = document.getElementById("thankYouPanel");
  const resetFormBtn = document.getElementById("resetInquiryBtn");

  if (inquiryForm && thankYouPanel) {
    const fields = {
      name: inquiryForm.querySelector("#fullName"),
      phone: inquiryForm.querySelector("#phoneNumber"),
      job: inquiryForm.querySelector("#jobTitle"),
      address: inquiryForm.querySelector("#address"),
    };

    const normalizePhone = (value) => {
      let digits = value.replace(/\D/g, "");
      if (digits.length === 12 && digits.startsWith("91")) {
        digits = digits.slice(2);
      } else if (digits.length === 11 && digits.startsWith("0")) {
        digits = digits.slice(1);
      }
      return digits;
    };

    const setFieldError = (input, errorMessage) => {
      const errEl = inquiryForm.querySelector(`[data-error-for="${input.id}"]`);
      if (errorMessage) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        if (errEl) {
          errEl.textContent = errorMessage;
          errEl.classList.add("is-visible");
        }
        return false;
      } else {
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        if (errEl) {
          errEl.textContent = "";
          errEl.classList.remove("is-visible");
        }
        return true;
      }
    };

    const validateField = (key) => {
      const input = fields[key];
      if (!input) return true;
      const val = input.value.trim();

      if (key === "name") {
        if (!val) return setFieldError(input, "Please enter your full name.");
        if (val.length < 2) return setFieldError(input, "Name must be at least 2 characters.");
        return setFieldError(input, "");
      }

      if (key === "phone") {
        const clean = normalizePhone(val);
        if (!val) return setFieldError(input, "Please enter your 10-digit mobile number.");
        if (!/^[6-9]\d{9}$/.test(clean)) {
          return setFieldError(input, "Enter a valid 10-digit Indian mobile number starting with 6–9.");
        }
        return setFieldError(input, "");
      }

      if (key === "job") {
        if (!val) return setFieldError(input, "Please enter your job title or occupation.");
        return setFieldError(input, "");
      }

      if (key === "address") {
        if (!val) return setFieldError(input, "Please enter your address or city.");
        if (val.length < 5) return setFieldError(input, "Please provide a slightly more complete address.");
        return setFieldError(input, "");
      }

      return true;
    };

    // Strip non-digits smoothly if user types in phone field (allow paste of +91 / spaces)
    if (fields.phone) {
      fields.phone.addEventListener("input", () => {
        const clean = normalizePhone(fields.phone.value).slice(0, 10);
        if (fields.phone.value.replace(/\D/g, "").length >= 10) {
          fields.phone.value = clean;
        }
        if (fields.phone.classList.contains("is-invalid")) {
          validateField("phone");
        }
      });
    }

    Object.keys(fields).forEach((key) => {
      const el = fields[key];
      if (!el) return;
      el.addEventListener("blur", () => validateField(key));
      el.addEventListener("input", () => {
        if (el.classList.contains("is-invalid")) {
          validateField(key);
        }
      });
    });

    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const results = Object.keys(fields).map((k) => validateField(k));
      if (results.includes(false)) {
        const firstInvalid = inquiryForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Normalize phone value before potential API submission
      if (fields.phone) {
        fields.phone.value = normalizePhone(fields.phone.value);
      }

      /*
       * NOTE FOR PRODUCTION:
       * Connect this payload to your backend API, Formspree, Google Apps Script,
       * or CRM webhook using fetch() before showing the Thank You state.
       *
       * const payload = {
       *   name: fields.name.value.trim(),
       *   phone: fields.phone.value.trim(),
       *   occupation: fields.job.value.trim(),
       *   address: fields.address.value.trim(),
       *   project: "Future City VIP Open Plots",
       *   submittedAt: new Date().toISOString()
       * };
       */

      const formWrapper = inquiryForm.closest("[data-form-wrapper]");
      inquiryForm.reset();
      inquiryForm.style.display = "none";
      if (formWrapper) {
        const heading = formWrapper.querySelector("[data-form-heading]");
        const intro = formWrapper.querySelector("[data-form-intro]");
        if (heading) heading.style.display = "none";
        if (intro) intro.style.display = "none";
      }

      thankYouPanel.classList.add("is-visible");
      thankYouPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", () => {
        thankYouPanel.classList.remove("is-visible");
        inquiryForm.style.display = "";
        const formWrapper = inquiryForm.closest("[data-form-wrapper]");
        if (formWrapper) {
          const heading = formWrapper.querySelector("[data-form-heading]");
          const intro = formWrapper.querySelector("[data-form-intro]");
          if (heading) heading.style.display = "";
          if (intro) intro.style.display = "";
        }
        if (fields.name) fields.name.focus();
      });
    }
  }

  /* 7. Dynamic Footer Year */
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
