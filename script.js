// ================================
// SADIKA JAHIN PORTFOLIO
// Interactive JavaScript
// ================================


// --------------------------------
// 1. DARK / LIGHT THEME
// --------------------------------

const themeButton = document.getElementById("themeButton");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "☀";
        } else {
            themeButton.textContent = "☾";
        }
    });
}


// --------------------------------
// 2. CURSOR GLOW EFFECT
// --------------------------------

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {
    window.addEventListener("mousemove", (event) => {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    });
}


// --------------------------------
// 3. ACTIVE NAVIGATION
// --------------------------------

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar nav a");

function updateActiveNav() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {
            link.classList.add("active");
        }

    });
}

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();


// --------------------------------
// 4. SMOOTH SCROLL
// --------------------------------

const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// --------------------------------
// 5. SCROLL REVEAL ANIMATION
// --------------------------------

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach((element) => {

    revealObserver.observe(element);

});


// --------------------------------
// 6. BACK TO TOP BUTTON
// --------------------------------

const topButton = document.getElementById("topButton");

if (topButton) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 650) {

            topButton.classList.add("visible");

        } else {

            topButton.classList.remove("visible");

        }

    });


    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// --------------------------------
// 7. BACKGROUND ORB PARALLAX
// --------------------------------

const orbOne = document.querySelector(".orb-one");
const orbTwo = document.querySelector(".orb-two");

window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY;

    if (orbOne) {

        orbOne.style.transform =
            "translateY(" + (scrollPosition * 0.025) + "px)";

    }

    if (orbTwo) {

        orbTwo.style.transform =
            "translateY(" + (scrollPosition * -0.018) + "px)";

    }

});


// --------------------------------
// 8. CARD HOVER TILT EFFECT
// --------------------------------

const cards = document.querySelectorAll(
    ".skill-card, .project-card, .life-card"
);

cards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -2;
        const rotateY = ((x - centerX) / centerX) * 2;

        card.style.transform =
            "perspective(800px) rotateX(" +
            rotateX +
            "deg) rotateY(" +
            rotateY +
            "deg) translateY(-6px)";

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


// --------------------------------
// 9. NAVBAR SHADOW ON SCROLL
// --------------------------------

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 18px 60px rgba(0,0,0,0.28)";

    } else {

        navbar.style.boxShadow =
            "0 18px 60px rgba(0,0,0,0.18)";

    }

});


// --------------------------------
// 10. PAGE LOADED ANIMATION
// --------------------------------

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

});


// --------------------------------
// 11. IMAGE FALLBACK
// --------------------------------

const profileImage = document.querySelector(
    ".profile-image-wrap img"
);

if (profileImage) {

    profileImage.addEventListener("error", () => {

        profileImage.style.display = "none";

        const parent = profileImage.parentElement;

        if (parent) {
            parent.classList.add("photo-placeholder");
        }

    });

}


// --------------------------------
// END
// --------------------------------