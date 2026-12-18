
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        menuToggle.innerHTML = '<i class="bi bi-x-lg"></i>';
    } else {
        menuToggle.innerHTML = '<i class="bi bi-list"></i>';
    }

});


// CLOSE MENU AFTER CLICKING A LINK
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="bi bi-list"></i>';

    });

});


// AUTOMATIC COPYRIGHT YEAR
const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();
