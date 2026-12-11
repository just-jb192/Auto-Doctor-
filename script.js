
// ==========================================
// AUTO DOCTORS - MAIN JAVASCRIPT
// ==========================================


// LOADING SCREEN
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 1000);
    }
});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        // Update accessibility state
        const isOpen = navMenu.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.innerHTML = isOpen ? "&times;" : "☰";
    });

    // Close menu after clicking a navigation link
    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = "☰";
        });
    });

    // Close menu when clicking outside it
    document.addEventListener("click", function (event) {
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = "☰";
        }
    });
}



// CONTACT FORM - FORMSUBMIT
const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = enquiryForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton.innerHTML;

        // Show loading state
        submitButton.disabled = true;
        submitButton.innerHTML =
            'SENDING... <i class="fa-solid fa-spinner fa-spin"></i>';

        try {

            const response = await fetch(enquiryForm.action, {
                method: "POST",
                body: new FormData(enquiryForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                submitButton.innerHTML =
                    'SENT SUCCESSFULLY <i class="fa-solid fa-check"></i>';

                enquiryForm.reset();

            } else {

                throw new Error("Submission failed");

            }

        } catch (error) {

            submitButton.innerHTML =
                'FAILED - TRY AGAIN <i class="fa-solid fa-exclamation-circle"></i>';

        }

        // Restore button after 3 seconds
        setTimeout(function () {

            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;

        }, 3000);

    });

}

