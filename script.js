// =====================================
// IYUNGA SECONDARY SCHOOL WEBSITE
// JAVASCRIPT INTERACTIONS
// =====================================


// =====================================
// SMOOTH NAVIGATION
// =====================================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function (event) {

        const href = this.getAttribute("href");

        // If the link is an internal section link
        if (href && href.startsWith("#")) {

            event.preventDefault();

            const section = document.querySelector(href);

            if (section) {

                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }

        // If the link is:
        // student/registration.html
        // DO NOTHING.
        // Let the browser open it normally.

    });

});


// =====================================
// 2. SECTION SCROLL ANIMATION
// =====================================

const sections = document.querySelectorAll("section:not(.hero)");

const sectionObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-section");

            }

        });

    },
    {
        threshold: 0.15
    }
);


sections.forEach(section => {
    sectionObserver.observe(section);
});


// =====================================
// 3. HERO ANIMATION
// =====================================

window.addEventListener("load", function () {

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {
        heroContent.classList.add("hero-show");
    }

});


// =====================================
// 4. ACTIVE NAVIGATION LINK
// =====================================

const pageSections = document.querySelectorAll(
    "section[id]"
);

const navigationLinks = document.querySelectorAll(
    "nav a"
);

const activeObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navigationLinks.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `nav a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    },
    {
        threshold: 0.5
    }
);


pageSections.forEach(section => {
    activeObserver.observe(section);
});


// =====================================
// 5. CLOSE MOBILE MENU
// =====================================

// This works if you add a mobile menu later.

const navigation = document.querySelector("#navigation");

const mobileLinks = document.querySelectorAll(
    "nav a"
);

mobileLinks.forEach(link => {

    link.addEventListener("click", function () {

        if (navigation) {
            navigation.classList.remove("show-menu");
        }

    });

});


// =====================================
// 6. MOBILE MENU BUTTON
// =====================================

// This works if your HTML contains:
// class="menu-btn"

const menuButton = document.querySelector(".menu-btn");

if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

        navigation.classList.toggle("show-menu");

    });

}