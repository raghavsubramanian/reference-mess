/**
 * SITE CONFIGURATION
 * ------------------
 * Edit the values below when you're ready to plug in your real links:
 *
 * 1. formUrl:        Paste your Google Form / Tally link to replace the
 *                    inline intro generator with a direct signup button.
 * 2. whatsappNumber: Optional digits-only number with country code
 *                    (e.g. "919876543210") to show a "Send on WhatsApp" button.
 * 3. contactEmail:   Optional email (e.g. "you@example.com") to show an
 *                    "Open in Email" button after someone generates their intro.
 */
const SITE_CONFIG = {
  formUrl: "",
  whatsappNumber: "",
  contactEmail: "",
};

document.addEventListener("DOMContentLoaded", () => {
  // Theme toggle (persists preference; respects system preference on first visit)
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#131614" : "#FBF8F3");
    }
    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  };

  const initialTheme = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("rm-theme", next);
      } catch {}
    });
  }

  // Mobile menu toggle
  const menuBtn = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Existing solutions filter tabs
  const filterButtons = document.querySelectorAll(".filter-btn");
  const landscapeCards = document.querySelectorAll(".l-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      landscapeCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  // External form mode vs. built-in intro generator
  const externalBox = document.getElementById("external-form-box");
  const externalLink = document.getElementById("external-form-link");
  const interestForm = document.getElementById("interest-form");

  if (SITE_CONFIG.formUrl && externalBox && externalLink && interestForm) {
    externalLink.href = SITE_CONFIG.formUrl;
    externalBox.hidden = false;
    interestForm.hidden = true;
  }

  // Copy page link helper
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  if (copyLinkBtn && copyFeedback) {
    copyLinkBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        copyFeedback.textContent = "Link copied.";
      } catch {
        copyFeedback.textContent = "Copy the URL from your browser bar.";
      }
      window.setTimeout(() => {
        copyFeedback.textContent = "";
      }, 2800);
    });
  }

  // Inline intro generator
  if (interestForm) {
    const resultBox = document.getElementById("form-result");
    const resultText = document.getElementById("result-text");
    const copyReplyBtn = document.getElementById("copy-reply-btn");
    const waLink = document.getElementById("whatsapp-reply-link");
    const emailLink = document.getElementById("email-reply-link");
    const resultHint = document.getElementById("result-hint");

    interestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!interestForm.checkValidity()) {
        interestForm.reportValidity();
        return;
      }

      const name = document.getElementById("f-name").value.trim();
      const city = document.getElementById("f-city").value.trim();
      const contact = document.getElementById("f-contact").value.trim();
      const track = document.getElementById("f-track").value;
      const note = document.getElementById("f-note").value.trim();

      const lines = [
        `Hey — interested in joining the founding ~20 for The Reference Mess.`,
        `Name: ${name}`,
        `City: ${city}`,
        `Contact: ${contact}`,
        `Track: ${track}`,
      ];
      if (note) lines.push(`One thing to get right: ${note}`);

      const message = lines.join("\n");
      resultText.textContent = message;
      resultBox.hidden = false;

      const encoded = encodeURIComponent(message);
      const hasDirectTarget = Boolean(SITE_CONFIG.whatsappNumber || SITE_CONFIG.contactEmail);

      if (SITE_CONFIG.whatsappNumber && waLink) {
        const cleanNum = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
        waLink.href = `https://wa.me/${cleanNum}?text=${encoded}`;
        waLink.hidden = false;
      }

      if (SITE_CONFIG.contactEmail && emailLink) {
        const subject = encodeURIComponent("The Reference Mess — Founding Builder Intro");
        emailLink.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${encoded}`;
        emailLink.hidden = false;
      }

      if (hasDirectTarget && resultHint) {
        resultHint.textContent = "Click to send directly, or copy and paste into your reply.";
      }

      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    if (copyReplyBtn) {
      copyReplyBtn.addEventListener("click", async () => {
        const text = resultText.textContent;
        const original = copyReplyBtn.textContent;
        try {
          await navigator.clipboard.writeText(text);
          copyReplyBtn.textContent = "Copied!";
        } catch {
          copyReplyBtn.textContent = "Select & copy above";
        }
        window.setTimeout(() => {
          copyReplyBtn.textContent = original;
        }, 2200);
      });
    }
  }
});
