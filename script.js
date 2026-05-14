const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const faqButtons = document.querySelectorAll(".faq-item");
const form = document.querySelector(".contact-form");
const statusText = document.querySelector(".form-status");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});



navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const symbol = button.querySelector("strong");
    const isOpen = answer.classList.toggle("open");
    symbol.textContent = isOpen ? "-" : "+";
  });
});

const setError = (field, message) => {
  const label = field.closest("label");
  label.querySelector("small").textContent = message;
  field.setAttribute("aria-invalid", "true");
};

const clearError = (field) => {
  const label = field.closest("label");
  label.querySelector("small").textContent = "";
  field.removeAttribute("aria-invalid");
};

const validatePhone = (phone) => {
  const phonePattern = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;
  return phonePattern.test(phone.trim());
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = {
    name: form.elements.name,
    phone: form.elements.phone,
    course: form.elements.course,
    message: form.elements.message,
  };

  let isValid = true;
  Object.values(fields).forEach(clearError);
  statusText.textContent = "";

  if (fields.name.value.trim().length < 2) {
    setError(fields.name, "Ism kamida 2 ta belgidan iborat bo'lishi kerak.");
    isValid = false;
  }

  if (!validatePhone(fields.phone.value)) {
    setError(fields.phone, "Telefon formati: +998 90 123 45 67.");
    isValid = false;
  }

  if (!fields.course.value) {
    setError(fields.course, "Iltimos, kursni tanlang.");
    isValid = false;
  }

  if (fields.message.value.trim().length < 10) {
    setError(fields.message, "Xabar kamida 10 ta belgidan iborat bo'lishi kerak.");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  statusText.textContent = "Rahmat! So'rovingiz qabul qilindi.";
  form.reset();
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");

  if(window.scrollY > 50){
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

AOS.init();
