
// ==================================================
// Sambhunath Sahu — Portfolio JavaScript
// Mobile navigation, scroll animations, active links,
// current year, and contact email interaction.
// ==================================================

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const header = document.querySelector(".header");
  const navItems = document.querySelectorAll(".nav-links a");
  const currentYear = document.getElementById("currentYear");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  // 1. Automatically update the footer year.
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation.
  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("menu-open");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
      );

      navLinks.classList.toggle("open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    // Close the menu after selecting a navigation link.
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close the menu using the Escape key.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    // Reset mobile navigation when returning to desktop width.
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // 3. Add a subtle header border after scrolling.
  function updateHeader() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // 4. Reveal sections as they enter the viewport.
  const revealElements = document.querySelectorAll(".reveal");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback for older browsers and reduced-motion settings.
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });
  }

  // 5. Highlight the navigation item for the visible section.
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navItems.forEach((link) => {
            const isActive =
              link.getAttribute("href") === `#${entry.target.id}`;

            if (isActive) {
              link.classList.add("active");
              link.setAttribute("aria-current", "location");
            } else {
              link.classList.remove("active");
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // 6. Contact form: prepare a message in the visitor's email app.
  // This works without a server, but it does not send the email itself.
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
      }

      // Replace this placeholder with your real email address.
      const recipient = "sambhunath6246@gmail.com";

      const subject = encodeURIComponent(
        `Portfolio enquiry from ${name}`
      );

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      const gmailComposeURL =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${subject}&body=${body}`;

      formStatus.textContent =
        "Opening Gmail with your message ready to send.";

      // Use a normal browser navigation to open the default email app.
      window.open(gmailComposeURL, "_blank", "noopener,noreferrer");
    });
  }

  // 7. Lightweight animated code rain in the page background.
  // It stays behind the portfolio content and respects reduced-motion settings.
  const codeCanvas = document.getElementById("codeBackground");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (codeCanvas && !motionPreference.matches) {
    const context = codeCanvas.getContext("2d");
    const codeTokens = [
      "class", "public", "static", "void", "main()", "String",
      "System.out", "SELECT", "FROM", "WHERE", "JOIN", "INSERT",
      "HTML", "CSS", "Java", "JDBC", "Spring", "Hibernate",
      "{ }", "</>", "=>", "();", "const", "return", "try"
    ];
    const fontSize = 13;
    let columns = [];
    let canvasWidth = 0;
    let canvasHeight = 0;
    let animationFrame = 0;

    function resizeCodeCanvas() {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      codeCanvas.width = Math.floor(canvasWidth * pixelRatio);
      codeCanvas.height = Math.floor(canvasHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const columnCount = Math.ceil(canvasWidth / 118);
      columns = Array.from({ length: columnCount }, () => ({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        speed: 0.18 + Math.random() * 0.42,
        token: codeTokens[Math.floor(Math.random() * codeTokens.length)],
        tint: Math.random() > 0.72 ? "#16834a" : "#285b9f"
      }));
    }

    function drawCodeRain() {
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.font = `${fontSize}px "Courier New", monospace`;

      columns.forEach((column) => {
        context.fillStyle = column.tint;
        context.globalAlpha = 0.48;
        context.fillText(column.token, column.x, column.y);

        column.y += column.speed;
        if (column.y > canvasHeight + 30) {
          column.y = -20 - Math.random() * 180;
          column.x = Math.random() * canvasWidth;
          column.token = codeTokens[Math.floor(Math.random() * codeTokens.length)];
          column.speed = 0.18 + Math.random() * 0.42;
        }
      });

      context.globalAlpha = 1;
      animationFrame = window.requestAnimationFrame(drawCodeRain);
    }

    resizeCodeCanvas();
    drawCodeRain();
    window.addEventListener("resize", resizeCodeCanvas, { passive: true });

    // Stop the animation when the visitor switches tabs to save resources.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame);
      } else {
        window.cancelAnimationFrame(animationFrame);
        drawCodeRain();
      }
    });
  }

});
