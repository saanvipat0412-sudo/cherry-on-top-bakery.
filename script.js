// script.js - Cherry on Top Bakery
// Everything runs after the page has loaded
document.addEventListener("DOMContentLoaded", function () {

    // ----- 1. Mobile menu toggle -----
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", function () {
        // Show or hide the menu links
        navLinks.classList.toggle("open");

        // Change the button text to match
        if (navLinks.classList.contains("open")) {
            menuToggle.textContent = "Close";
        } else {
            menuToggle.textContent = "Menu";
        }
    });

    // ----- 2. Design Your Own Bento Box: live summary (products page only) -----
    const bentoForm = document.getElementById("bento-form");
    const bentoSummary = document.getElementById("bento-summary");

    // Looks through one group of radio buttons and returns the chosen value
    function getChoice(className) {
        const radios = document.getElementsByClassName(className);
        for (const radio of radios) {
            if (radio.checked) {
                return radio.value;
            }
        }
        return "not chosen yet";
    }

    function updateSummary() {
        const shape = getChoice("shape-option");
        const icing = getChoice("icing-option");
        const flavour = getChoice("flavour-option");
        bentoSummary.textContent = `Your bento box: ${shape} | ${icing} icing | ${flavour} flavour`;
    }

    // The other pages have no bento form, so check first
    if (bentoForm !== null) {
        updateSummary();

        // Event delegation: one listener on the form catches every click inside it
        bentoForm.addEventListener("click", function (e) {
            if (e.target.classList.contains("choice")) {
                updateSummary();
            }
        });
    }

    // ----- 3. Thank-you message when a form is sent -----
    // The browser checks required fields first, so this only runs for a valid form
    const orderForms = document.getElementsByClassName("order-form");

    for (const form of orderForms) {
        form.addEventListener("submit", function (e) {
            const message = e.currentTarget.querySelector(".form-message");
            message.textContent = "Thank you! Your email app should open now. If it does not, please email us at cherrycakesbangalore@yahoo.com.";
        });
    }
});
