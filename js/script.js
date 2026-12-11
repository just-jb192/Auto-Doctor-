
// ==============================
// LOADING SCREEN
// ==============================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    // Only run if the loading screen exists
    if (loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 1500);
    }

});


// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });


    // CLOSE MENU AFTER CLICKING A LINK

    document.querySelectorAll("#nav-menu a").forEach(function (link) {

        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
        });

    });

}


// ==============================
// CONTACT FORM
// FORMSPREE SUBMISSION
// ==============================

const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function () {

        const submitButton = enquiryForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML =
                'SENDING... <i class="fa-solid fa-spinner fa-spin"></i>';
        }

        // Allow the browser to submit the form
        // directly to Formspree.
        // Do NOT use event.preventDefault() here.

    });

}
