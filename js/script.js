
/* ===============================
   MENU MOBILE
================================ */

const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    // fermer le menu quand on clique sur un lien
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });
    });
}

/* ===============================
   FAQ ACCORDÉON
================================ */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});

/* ===============================
   ANIMATION AU SCROLL
================================ */

const animatedElements = document.querySelectorAll(
    ".card, .step, .team-card, .hero-content, .section-subtitle"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in", "show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

animatedElements.forEach(el => {
    el.classList.add("fade-in");
    observer.observe(el);
});