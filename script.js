// Mise à jour automatique de l'année dans le footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Gestion du slide automatique
const slideItems = document.querySelectorAll(".slide-item");
const indicators = document.querySelectorAll(".indicator");
let currentSlide = 0;
const totalSlides = slideItems.length;

function showSlide(index) {
  // Retirer la classe active de tous les slides et indicateurs
  slideItems.forEach((item) => item.classList.remove("active"));
  indicators.forEach((indicator) => indicator.classList.remove("active"));

  // Ajouter la classe active au slide et indicateur actuel
  slideItems[index].classList.add("active");
  indicators[index].classList.add("active");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

// Démarrer le slide automatique (change toutes les 1 seconde)
let slideInterval = setInterval(nextSlide, 1000);

// Permettre la navigation manuelle avec les indicateurs
indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    currentSlide = index;
    showSlide(currentSlide);
    // Réinitialiser le timer après un clic manuel
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 1000);
  });
});

// Pause le slide au survol et reprend au départ
const slideContainer = document.querySelector(".slide-container");
if (slideContainer) {
  slideContainer.addEventListener("mouseenter", () => {
    clearInterval(slideInterval);
  });

  slideContainer.addEventListener("mouseleave", () => {
    slideInterval = setInterval(nextSlide, 1000);
  });
}

// Gestion du formulaire de contact
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !phone || !subject || !message) {
      feedback.textContent = "Merci de remplir tous les champs.";
      feedback.classList.remove("success");
      feedback.classList.add("error");
      return;
    }

    // Validation basique de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      feedback.textContent = "Veuillez entrer une adresse e-mail valide.";
      feedback.classList.remove("success");
      feedback.classList.add("error");
      return;
    }

    // Validation basique du téléphone
    const phoneRegex = /^[0-9\s\+\-\(\)]+$/;
    if (!phoneRegex.test(phone) || phone.length < 8) {
      feedback.textContent = "Veuillez entrer un numéro de téléphone valide.";
      feedback.classList.remove("success");
      feedback.classList.add("error");
      return;
    }

    // Simulation d'envoi (ici tu pourrais envoyer vers un vrai backend)
    feedback.textContent =
      "Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.";
    feedback.classList.remove("error");
    feedback.classList.add("success");

    // Réinitialiser le formulaire après 5 secondes
    setTimeout(() => {
      contactForm.reset();
      feedback.textContent = "";
      feedback.classList.remove("success", "error");
    }, 5000);
  });
}

// Animation au scroll (optionnel - pour un effet plus dynamique)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observer les sections pour l'animation
document.querySelectorAll(".section").forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(20px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});