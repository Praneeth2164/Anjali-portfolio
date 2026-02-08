(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hero typing effect (Edwin-style)
  var typedEl = document.getElementById("hero-typed");
  if (typedEl) {
    var phrases = [
      "Figma, UX, and engineering.",
      "user-centered design.",
      "clean interfaces.",
      "scalable solutions."
    ];
    var index = 0;
    var charIndex = 0;
    var isDeleting = false;
    var tick = 80;

    function type() {
      var current = phrases[index];
      if (isDeleting) {
        typedEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        tick = 40;
      } else {
        typedEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        tick = 80;
      }
      if (!isDeleting && charIndex === current.length) {
        tick = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % phrases.length;
        tick = 400;
      }
      setTimeout(type, tick);
    }
    setTimeout(type, 600);
  }

  // Nav toggle (Menu / drawer)
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Scroll reveal: add .is-revealed when element enters viewport
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (!revealEls.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -60px 0px",
      threshold: 0.1
    }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
})();
