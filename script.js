/* =====================================
   LUVVORA — INTERACTIVE EXPERIENCE
===================================== */

// 1. Animasi muncul ketika halaman dibuka

document.addEventListener("DOMContentLoaded", () => {

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {
        heroContent.style.opacity = "0";
        heroContent.style.transform = "translateY(25px)";

        setTimeout(() => {
            heroContent.style.transition = "all 1.2s ease";
            heroContent.style.opacity = "1";
            heroContent.style.transform = "translateY(0)";
        }, 200);
    }

});


// 2. Animasi bintang kecil

const decorations = document.querySelectorAll(".hero-decoration");

decorations.forEach((star, index) => {

    star.addEventListener("mouseenter", () => {
        star.style.transform = "scale(1.7) rotate(90deg)";
        star.style.transition = "0.4s ease";
    });

    star.addEventListener("mouseleave", () => {
        star.style.transform = "";
    });

});


// 3. Efek muncul saat section terlihat

const revealElements = document.querySelectorAll(
    ".category-card, .intro h2, .greetings-section h2, .portfolio-section h2, .pricing-section h2, .contact-section h2"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("revealed");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


// 4. Tahun otomatis pada footer

const footerText = document.querySelector("footer small");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} LUVVORA. Made with love.`;
}


// 5. Efek klik pada tombol navigasi

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

    });

});
