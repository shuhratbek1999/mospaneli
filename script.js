const burger = document.querySelector(".burger");
const mobileMenu = document.querySelector(".mobile-menu");
const overlay = document.createElement("div");
overlay.classList.add("overlay");
document.body.appendChild(overlay);
// Modal open/close
const modal = document.getElementById("requestModal");
const modalOverlay = modal.querySelector(".modal-overlay");
const modalClose = modal.querySelector(".modal-close");
const modalBtns = document.querySelectorAll(".btn-primary, .mobile-btn"); // barcha "Оставить заявку" buttonlar

modalBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.add("active");
  });
});

// Close modal
modalOverlay.addEventListener("click", () => modal.classList.remove("active"));
modalClose.addEventListener("click", () => modal.classList.remove("active"));

// Submit form (example)
const modalForm = modal.querySelector(".modal-form");
modalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Ваша заявка отправлена!");
  modal.classList.remove("active");
  modalForm.reset();
});

// Burger click
burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  overlay.classList.toggle("active");
});

// Overlay click
overlay.addEventListener("click", () => {
  burger.classList.remove("active");
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
});

// Mobile menu linklarini bosganda yopish
const mobileLinks = document.querySelectorAll(
  ".mobile-menu nav a, .mobile-menu nav button"
);
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    mobileMenu.classList.remove("active");
    overlay.classList.remove("active");
  });
});

overlay.classList.add("overlay");
document.body.appendChild(overlay);

// Burger click
burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  overlay.classList.toggle("active");
});

// Overlay click
overlay.addEventListener("click", () => {
  burger.classList.remove("active");
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
});

// Mobile menu linklarini bosganda yopish

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light")
    ? "🌞"
    : "🌙";
});

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  burger.classList.remove("active");
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
});

// ===== Hero Stats Counter =====
const counters = document.querySelectorAll(".stat");
counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const speed = 200; // Lower = faster

    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});

// ===== Testimonials Slider =====
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
let currentIndex = 0;

const showTestimonial = (index) => {
  testimonials.forEach((test, i) => {
    test.classList.toggle("active", i === index);
  });
};

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentIndex);
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
});

// Auto slide every 6 seconds
setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
}, 6000);

// ===== FAQ Accordion =====
const accBtns = document.querySelectorAll(".acc-btn");
accBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const isOpen = content.style.display === "block";

    accBtns.forEach((b) => (b.nextElementSibling.style.display = "none"));
    content.style.display = isOpen ? "none" : "block";
  });
});

// ===== Scroll Reveal =====
const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 50) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
