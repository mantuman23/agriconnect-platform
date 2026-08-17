// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// ========================================
// CLOSE MOBILE MENU WHEN LINK IS CLICKED
// ========================================

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// ========================================
// DARK MODE
// ========================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

});


// ========================================
// NEWSLETTER FORM
// ========================================

const newsletterForm =
    document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value;

    if (email === "") {

        alert("Please enter your email.");

        return;

    }

    alert(
        "Thank you for subscribing to AgriConnect!"
    );

    newsletterForm.reset();

});