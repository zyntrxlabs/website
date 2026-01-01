/* =========================================================
   ZYNTRX LABS – GLOBAL JAVASCRIPT
   Stable | Lightweight | Enterprise-ready
   No External Libraries
   ========================================================= */


/* =========================================================
   SCROLL REVEAL ANIMATION
   ========================================================= */

/*
   Elements with class "reveal" animate
   into view when they enter the viewport.
*/

const revealElements = document.querySelectorAll(".reveal");

function handleReveal() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const revealOffset = 120;

    if (elementTop < windowHeight - revealOffset) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleReveal);
window.addEventListener("load", handleReveal);


/* =========================================================
   STATISTICS COUNTER ANIMATION
   ========================================================= */

/*
   Example HTML:
   <span class="stat-number" data-target="250">0</span>
*/

const statCounters = document.querySelectorAll(".stat-number");
let statsAnimated = false;

function animateCounters() {
  statCounters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    let current = 0;
    const increment = Math.max(1, Math.floor(target / 120));

    function update() {
      current += increment;

      if (current < target) {
        counter.innerText = current;
        requestAnimationFrame(update);
      } else {
        counter.innerText = target + "+";
      }
    }

    update();
  });
}

function triggerCounters() {
  if (statsAnimated || statCounters.length === 0) return;

  const firstCounter = statCounters[0];
  const rect = firstCounter.getBoundingClientRect();

  if (rect.top < window.innerHeight - 150) {
    statsAnimated = true;
    animateCounters();
  }
}

window.addEventListener("scroll", triggerCounters);
window.addEventListener("load", triggerCounters);


/* =========================================================
   SMOOTH PAGE TRANSITION (INTERNAL LINKS)
   ========================================================= */

/*
   Adds fade-out animation before
   navigating between internal pages.
*/

const allLinks = document.querySelectorAll("a[href]");

allLinks.forEach((link) => {
  const href = link.getAttribute("href");

  if (
    href &&
    !href.startsWith("#") &&
    !href.startsWith("http") &&
    !href.startsWith("mailto") &&
    !href.startsWith("tel")
  ) {
    link.addEventListener("click", (event) => {
      event.preventDefault();

      document.body.style.transition = "opacity 0.4s ease";
      document.body.style.opacity = "0";

      setTimeout(() => {
        window.location.href = href;
      }, 400);
    });
  }
});


/* =========================================================
   CONTACT FORM UX FEEDBACK
   ========================================================= */

/*
   Improves user experience.
   Does NOT override backend handling.
*/

const contactForm = document.querySelector("form[name='contact']");

if (contactForm) {
  contactForm.addEventListener("submit", () => {
    const submitButton = contactForm.querySelector("button[type='submit']");

    if (submitButton) {
      submitButton.innerText = "Sending...";
      submitButton.disabled = true;
    }
  });
}


/* =========================================================
   ACCESSIBILITY – FOCUS HANDLING
   ========================================================= */

/*
   Removes focus outline for mouse users,
   keeps it for keyboard navigation.
*/

document.addEventListener("mousedown", () => {
  document.body.classList.add("using-mouse");
});

document.addEventListener("keydown", () => {
  document.body.classList.remove("using-mouse");
});


/* =========================================================
   GALLERY IMAGE LOAD POLISH
   ========================================================= */

/*
   Adds subtle fade-in effect once images load
*/

const galleryImages = document.querySelectorAll(".gallery-image img");

galleryImages.forEach((img) => {
  img.style.opacity = "0";
  img.style.transition = "opacity 0.6s ease";

  if (img.complete) {
    img.style.opacity = "1";
  } else {
    img.addEventListener("load", () => {
      img.style.opacity = "1";
    });
  }
});


/* =========================================================
   SAFETY CHECK – ENSURE SCRIPT LOADED
   ========================================================= */

console.log("Zyntrx Labs scripts loaded successfully.");
