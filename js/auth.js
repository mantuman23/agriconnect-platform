/* ========================================
   AGRICONNECT AUTHENTICATION
======================================== */


/* ========================================
   GET AUTH FORMS
======================================== */

const registerForm =
    document.getElementById("registerForm");

const loginForm =
    document.getElementById("loginForm");

const showLogin =
    document.getElementById("showLogin");

const showRegister =
    document.getElementById("showRegister");

const authFormArea =
    document.querySelector(".auth-form-area");


/* ========================================
   REGISTER → LOGIN
======================================== */

showLogin.addEventListener(
    "click",
    function () {

        authFormArea.classList.add(
            "switching"
        );

        registerForm.classList.remove(
            "active"
        );

        setTimeout(
            function () {

                loginForm.classList.add(
                    "active"
                );

                authFormArea.classList.remove(
                    "switching"
                );

            },
            150
        );

    }
);


/* ========================================
   LOGIN → REGISTER
======================================== */

showRegister.addEventListener(
    "click",
    function () {

        authFormArea.classList.add(
            "switching"
        );

        loginForm.classList.remove(
            "active"
        );

        setTimeout(
            function () {

                registerForm.classList.add(
                    "active"
                );

                authFormArea.classList.remove(
                    "switching"
                );

            },
            150
        );

    }
);


/* ========================================
   AGRICULTURE SLIDESHOW
======================================== */

const slides =
    document.querySelectorAll(
        ".auth-slide"
    );

const dots =
    document.querySelectorAll(
        ".slide-dot"
    );

const slideTitle =
    document.getElementById(
        "slideTitle"
    );

const slideDescription =
    document.getElementById(
        "slideDescription"
    );


/* ========================================
   SLIDE CONTENT
======================================== */

const slideContent = [

    {
        title:
            "Grow Smarter.<br>Farm Better.",

        description:
            "Connecting farmers, buyers and agricultural opportunities through technology."
    },

    {
        title:
            "Better Technology.<br>Better Harvests.",

        description:
            "Discover smarter farming solutions, useful resources and modern agricultural tools."
    },

    {
        title:
            "Connecting Farmers.<br>Creating Opportunities.",

        description:
            "Find markets, connect with buyers and discover new opportunities for your agricultural business."
    },

    {
        title:
            "From Farm.<br>To Market.",

        description:
            "AgriConnect brings the agricultural community together in one connected digital platform."
    }

];


let currentSlide = 0;


/* ========================================
   SHOW SLIDE
======================================== */

function showSlide(index) {

    if (index >= slides.length) {

        currentSlide = 0;

    }
    else if (index < 0) {

        currentSlide =
            slides.length - 1;

    }
    else {

        currentSlide = index;

    }


    /* -------------------------------
       CHANGE IMAGES
    ------------------------------- */

    slides.forEach(
        function (slide, index) {

            slide.classList.toggle(
                "active",
                index === currentSlide
            );

        }
    );


    /* -------------------------------
       CHANGE DOTS
    ------------------------------- */

    dots.forEach(
        function (dot, index) {

            dot.classList.toggle(
                "active",
                index === currentSlide
            );

        }
    );


    /* -------------------------------
       CHANGE TEXT
    ------------------------------- */

    const message =
        document.querySelector(
            ".auth-message"
        );


    message.style.opacity = "0";

    message.style.transform =
        "translateY(10px)";


    setTimeout(
        function () {

            slideTitle.innerHTML =
                slideContent[
                    currentSlide
                ].title;

            slideDescription.textContent =
                slideContent[
                    currentSlide
                ].description;


            message.style.opacity = "1";

            message.style.transform =
                "translateY(0)";

        },
        300
    );

}


/* ========================================
   SLIDE DOTS
======================================== */

dots.forEach(
    function (dot) {

        dot.addEventListener(
            "click",
            function () {

                const index =
                    Number(
                        dot.dataset.slide
                    );

                showSlide(index);

                resetSlideTimer();

            }
        );

    }
);


/* ========================================
   AUTOMATIC SLIDESHOW
======================================== */

let slideTimer =
    setInterval(
        function () {

            showSlide(
                currentSlide + 1
            );

        },
        6000
    );


function resetSlideTimer() {

    clearInterval(
        slideTimer
    );

    slideTimer =
        setInterval(
            function () {

                showSlide(
                    currentSlide + 1
                );

            },
            6000
        );

}


/* ========================================
   PASSWORD VISIBILITY
======================================== */

const passwordToggles =
    document.querySelectorAll(
        ".password-toggle"
    );


passwordToggles.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const targetId =
                    button.dataset.target;


                const input =
                    document.getElementById(
                        targetId
                    );


                if (
                    input.type === "password"
                ) {

                    input.type = "text";

                    button.classList.add(
                        "visible"
                    );

                    button.setAttribute(
                        "aria-label",
                        "Hide password"
                    );

                }
                else {

                    input.type = "password";

                    button.classList.remove(
                        "visible"
                    );

                    button.setAttribute(
                        "aria-label",
                        "Show password"
                    );

                }

            }
        );

    }
);


/* ========================================
   PASSWORD STRENGTH
======================================== */

const registerPassword =
    document.getElementById(
        "registerPassword"
    );

const confirmPassword =
    document.getElementById(
        "confirmPassword"
    );


const strengthBar =
    document.getElementById(
        "strengthBar"
    );

const strengthText =
    document.getElementById(
        "strengthText"
    );


const lengthRequirement =
    document.getElementById(
        "lengthRequirement"
    );

const uppercaseRequirement =
    document.getElementById(
        "uppercaseRequirement"
    );

const lowercaseRequirement =
    document.getElementById(
        "lowercaseRequirement"
    );

const numberRequirement =
    document.getElementById(
        "numberRequirement"
    );

const specialRequirement =
    document.getElementById(
        "specialRequirement"
    );


const passwordMatch =
    document.getElementById(
        "passwordMatch"
    );


/* ========================================
   CHECK PASSWORD STRENGTH
======================================== */

function checkPasswordStrength() {

    const password =
        registerPassword.value;


    const hasLength =
        password.length >= 8;

    const hasUppercase =
        /[A-Z]/.test(password);

    const hasLowercase =
        /[a-z]/.test(password);

    const hasNumber =
        /[0-9]/.test(password);

    const hasSpecial =
        /[^A-Za-z0-9]/.test(password);


    updateRequirement(
        lengthRequirement,
        hasLength
    );

    updateRequirement(
        uppercaseRequirement,
        hasUppercase
    );

    updateRequirement(
        lowercaseRequirement,
        hasLowercase
    );

    updateRequirement(
        numberRequirement,
        hasNumber
    );

    updateRequirement(
        specialRequirement,
        hasSpecial
    );


    const score =
        [
            hasLength,
            hasUppercase,
            hasLowercase,
            hasNumber,
            hasSpecial
        ].filter(Boolean).length;


    if (password === "") {

        strengthBar.style.width =
            "0%";

        strengthText.textContent =
            "Password strength";

        return;

    }


    if (score <= 2) {

        strengthBar.style.width =
            "35%";

        strengthText.textContent =
            "Weak password";

    }
    else if (score <= 4) {

        strengthBar.style.width =
            "70%";

        strengthText.textContent =
            "Good password";

    }
    else {

        strengthBar.style.width =
            "100%";

        strengthText.textContent =
            "Strong password";

    }

}


/* ========================================
   UPDATE REQUIREMENT
======================================== */

function updateRequirement(
    element,
    valid
) {

    if (valid) {

        element.classList.add(
            "valid"
        );

        element.querySelector(
            "span"
        ).textContent = "✓";

    }
    else {

        element.classList.remove(
            "valid"
        );

        element.querySelector(
            "span"
        ).textContent = "○";

    }

}


/* ========================================
   CHECK PASSWORD MATCH
======================================== */

function checkPasswordMatch() {

    const password =
        registerPassword.value;

    const confirmation =
        confirmPassword.value;


    if (confirmation === "") {

        passwordMatch.textContent =
            "";

        passwordMatch.className =
            "password-match";

        return;

    }


    if (
        password === confirmation
    ) {

        passwordMatch.textContent =
            "✓ Passwords match";

        passwordMatch.className =
            "password-match match";

    }
    else {

        passwordMatch.textContent =
            "✕ Passwords do not match";

        passwordMatch.className =
            "password-match no-match";

    }

}


/* ========================================
   PASSWORD INPUT LISTENERS
======================================== */

registerPassword.addEventListener(
    "input",
    function () {

        checkPasswordStrength();

        checkPasswordMatch();

    }
);


confirmPassword.addEventListener(
    "input",
    function () {

        checkPasswordMatch();

    }
);


/* ========================================
   REGISTER
======================================== */

const registerButton =
    document.getElementById(
        "registerButton"
    );


registerButton.addEventListener(
    "click",
    function () {

        const name =
            document.getElementById(
                "registerName"
            ).value.trim();


        const email =
            document.getElementById(
                "registerEmail"
            ).value.trim()
                .toLowerCase();


        const accountType =
            document.getElementById(
                "accountType"
            ).value;

        const userLocation =
            document.getElementById(
                "userLocation"
            ).value;

        const password =
            registerPassword.value;


        const confirm =
            confirmPassword.value;


        /* -------------------------------
           BASIC VALIDATION
        ------------------------------- */

        if (name === "") {

            alert(
                "Please enter your full name."
            );

            return;

        }


        if (email === "") {

            alert(
                "Please enter your email address."
            );

            return;

        }


        if (accountType === "") {

            alert(
                "Please select your account type."
            );

            return;

        }

        if (userLocation === "") {

            alert(
                "Please select your location."
            );

            return;

        }


        /* -------------------------------
           STRONG PASSWORD
        ------------------------------- */

        const strongPassword =
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password) &&
            /[^A-Za-z0-9]/.test(password);


        if (!strongPassword) {

            alert(
                "Please create a strong password using at least 8 characters, an uppercase letter, a lowercase letter, a number and a special character."
            );

            return;

        }


        /* -------------------------------
           CONFIRM PASSWORD
        ------------------------------- */

        if (
            password !== confirm
        ) {

            alert(
                "Passwords do not match."
            );

            return;

        }


        /* -------------------------------
           GET USERS
        ------------------------------- */

        const users =
            JSON.parse(
                localStorage.getItem(
                    "agriConnectUsers"
                )
            ) || [];


        /* -------------------------------
           CHECK EMAIL
        ------------------------------- */

        const existingUser =
            users.find(
                function (user) {

                    return (
                        user.email ===
                        email
                    );

                }
            );


        if (existingUser) {

            alert(
                "An account with this email already exists."
            );

            return;

        }


        /* -------------------------------
           CREATE USER
        ------------------------------- */

        const newUser = {

            id:
                "USER-" +
                Date.now(),

            name:
                name,

            email:
                email,

            password:
                password,

            accountType:
                accountType,

            location:
                userLocation

        };


        users.push(
            newUser
        );


        localStorage.setItem(
            "agriConnectUsers",
            JSON.stringify(users)
        );


        alert(
            "Account created successfully!"
        );


        /* -------------------------------
           CLEAR FORM
        ------------------------------- */

        document.getElementById(
            "registerName"
        ).value = "";

        document.getElementById(
            "registerEmail"
        ).value = "";

        document.getElementById(
            "accountType"
        ).value = "";

        document.getElementById(
            "userLocation"
        ).value = "";

        registerPassword.value = "";

        confirmPassword.value = "";


        checkPasswordStrength();

        checkPasswordMatch();


        /* -------------------------------
           SHOW LOGIN
        ------------------------------- */

        registerForm.classList.remove(
            "active"
        );

        loginForm.classList.add(
            "active"
        );

    }
);


/* ========================================
   LOGIN
======================================== */

const loginButton =
    document.getElementById(
        "loginButton"
    );


loginButton.addEventListener(
    "click",
    function () {

        const email =
            document.getElementById(
                "loginEmail"
            ).value.trim()
                .toLowerCase();


        const password =
            document.getElementById(
                "loginPassword"
            ).value;


        if (email === "") {

            alert(
                "Please enter your email address."
            );

            return;

        }


        if (password === "") {

            alert(
                "Please enter your password."
            );

            return;

        }


        const users =
            JSON.parse(
                localStorage.getItem(
                    "agriConnectUsers"
                )
            ) || [];


        const user =
            users.find(
                function (user) {

                    return (
                        user.email === email &&
                        user.password === password
                    );

                }
            );


        if (!user) {

            alert(
                "Incorrect email or password."
            );

            return;

        }


        const loggedInUser = {

            id:
                user.id,

            name:
                user.name,

            email:
                user.email,

            accountType:
                user.accountType,

            location:
                user.location

        };


        localStorage.setItem(
            "agriConnectCurrentUser",
            JSON.stringify(
                loggedInUser
            )
        );


        alert(
            "Welcome back, " +
            user.name +
            "!"
        );


        window.location.href =
            "dashboard.html";

    }
);


/* ========================================
   GOOGLE BUTTONS
======================================== */

const googleRegister =
    document.getElementById(
        "googleRegister"
    );

const googleLogin =
    document.getElementById(
        "googleLogin"
    );


googleRegister.addEventListener(
    "click",
    function () {

        alert(
            "Google authentication will be connected when we build the Django backend."
        );

    }
);


googleLogin.addEventListener(
    "click",
    function () {

        alert(
            "Google authentication will be connected when we build the Django backend."
        );

    }
);


/* ========================================
   START SLIDESHOW
======================================== */

showSlide(0);


/* ========================================
   OPEN CORRECT AUTH FORM
======================================== */

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const authMode =
    urlParams.get("mode");


if (authMode === "login") {

    registerForm.classList.remove(
        "active"
    );

    loginForm.classList.add(
        "active"
    );

}
else {

    loginForm.classList.remove(
        "active"
    );

    registerForm.classList.add(
        "active"
    );

}

