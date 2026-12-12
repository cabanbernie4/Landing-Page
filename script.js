const background = document.getElementById("heroBackground");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const dots = document.querySelectorAll(".dot");

const backgrounds = [
    "images/image 1.jpg",
    "images/image 2.webp",
    "images/image 3.jpg",
    "images/image 4.jpg"
];

let currentIndex = 0;


function showBackground(index) {

    currentIndex = (index + backgrounds.length) % backgrounds.length;

    background.style.backgroundImage =
        `url("${backgrounds[currentIndex]}")`;

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

}


nextBtn.addEventListener("click", () => {
    showBackground(currentIndex + 1);
});


prevBtn.addEventListener("click", () => {
    showBackground(currentIndex - 1);
});


dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showBackground(index);
    });

});


showBackground(0);

setInterval(() => {
    showBackground(currentIndex + 1);
}, 5000);

const typing = document.getElementById("typing");

const words = [
    "Computer Science Student",
    "Web Developer",
    "Programmer",
    "UI/UX Designer",
    "Technology Enthusiast"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];

    typing.textContent = deleting
        ? currentWord.substring(0, letterIndex--)
        : currentWord.substring(0, letterIndex++);


    if (!deleting && letterIndex > currentWord.length) {

        deleting = true;

        setTimeout(typeEffect, 1200);

    } else if (deleting && letterIndex < 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        letterIndex = 0;

        setTimeout(typeEffect, 400);

    } else {

        setTimeout(typeEffect, deleting ? 50 : 100);

    }

}

typeEffect();


const skillButtons = document.querySelectorAll(".skill-button");

const skillCircle = document.getElementById("skillCircle");

const skillPercentage = document.getElementById("skillPercentage");

const selectedSkill = document.getElementById("selectedSkill");

const skillProgress = document.getElementById("skillProgress");

const skillStatus = document.getElementById("skillStatus");


skillButtons.forEach(button => {

    button.addEventListener("click", () => {

        const skill = button.dataset.skill;

        const percent = Number(button.dataset.percent);

        const status = button.dataset.status;

        skillButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        skillCircle.style.setProperty("--percent", percent);

        skillPercentage.textContent = percent + "%";

        selectedSkill.textContent = skill;

        skillProgress.style.width = percent + "%";

        skillStatus.textContent = status;

    });

});

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-link");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

});


navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


const sections = document.querySelectorAll("main section[id]");


function updateNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }

    });


    navItems.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );

    });

}

window.addEventListener("scroll", updateNavigation);

const revealElements = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(element => {
    observer.observe(element);
});

const contactForm = document.getElementById("contactForm");

const formFeedback = document.getElementById("formFeedback");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const name = document.getElementById("visitorName").value.trim();

    const email = document.getElementById("visitorEmail").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    const recipient = "bernie@gmail.com";


    const emailBody =
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`;


    const mailtoLink =
        `mailto:${recipient}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(emailBody)}`;


    formFeedback.textContent = "Opening your email application...";


    window.location.href = mailtoLink;

});

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", () => {

    topBtn.classList.toggle(
        "visible",
        window.scrollY > 400
    );

});


topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

document.getElementById("year").textContent =
    new Date().getFullYear();
