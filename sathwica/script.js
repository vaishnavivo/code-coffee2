/* =========================================================
   SATHWIKA PORTFOLIO
   JavaScript
========================================================= */


/* ================= MOBILE MENU ================= */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }

});


/* Close mobile menu after clicking a link */

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuButton.textContent = "☰";

    });

});


/* ================= ACTIVE NAVIGATION ================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});


/* ================= DARK / LIGHT MODE ================= */

const themeButton =
    document.getElementById("themeButton");

const savedTheme =
    localStorage.getItem("sathwika-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeButton.textContent = "☾";

}


themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const darkMode =
        document.body.classList.contains("dark-mode");

    if (darkMode) {

        themeButton.textContent = "☾";

        localStorage.setItem(
            "sathwika-theme",
            "dark"
        );

    } else {

        themeButton.textContent = "☼";

        localStorage.setItem(
            "sathwika-theme",
            "light"
        );

    }

});


/* ================= PROJECT FILTER ================= */

const filterButtons =
    document.querySelectorAll(".filter-button");

const projectCards =
    document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        /* Remove active state */

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        /* Add active state */

        button.classList.add("active");

        const filter =
            button.getAttribute("data-filter");


        projectCards.forEach(card => {

            const category =
                card.getAttribute("data-category");


            if (
                filter === "all" ||
                category === filter
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* ================= CONTACT FORM ================= */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (
        !name ||
        !email ||
        !subject ||
        !message
    ) {

        formMessage.textContent =
            "Please fill in all the fields.";

        return;

    }


    /* Basic email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;

    }


    /*
        This validates the form locally.

        It does NOT pretend that an email
        was actually sent.

        To make this form send messages,
        connect it to a real form service
        or backend later.
    */

    formMessage.textContent =
        `Thank you, ${name}! Your message is ready to send.`;

    contactForm.reset();

});


/* ================= PROJECT LINK CHECK ================= */

/*
    This prevents placeholder project links
    from navigating to a fake URL.

    Replace the YOUR_... values in index.html
    with your actual project links.
*/

const projectLinks =
    document.querySelectorAll(".project-link");


projectLinks.forEach(link => {

    link.addEventListener("click", event => {

        const href =
            link.getAttribute("href");

        if (
            !href ||
            href.startsWith("YOUR_")
        ) {

            event.preventDefault();

            alert(
                "Please add the live project link in index.html first."
            );

        }

    });

});


/* ================= SMOOTH BUTTON FEEDBACK ================= */

const buttons =
    document.querySelectorAll(
        ".primary-button, .secondary-button"
    );


buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition =
            "transform 0.25s ease";

    });

});


/* ================= YEAR ================= */

/*
   If you later want the footer year to
   update automatically, this can be used.
*/

const currentYear =
    new Date().getFullYear();

console.log(
    `SATHWIKA Portfolio — ${currentYear}`
);