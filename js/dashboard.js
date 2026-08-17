/* ========================================
   AGRICONNECT DASHBOARD
======================================== */


/* ========================================
   GET CURRENT USER
======================================== */

const currentUser =
    JSON.parse(
        localStorage.getItem(
            "agriConnectCurrentUser"
        )
    );


/* ========================================
   PROTECT DASHBOARD
======================================== */

if (!currentUser) {

    window.location.href =
        "auth.html?mode=login";

}


/* ========================================
   USER ELEMENTS
======================================== */

const sidebarName =
    document.getElementById(
        "sidebarName"
    );

const sidebarRole =
    document.getElementById(
        "sidebarRole"
    );

const sidebarAvatar =
    document.getElementById(
        "sidebarAvatar"
    );


const topbarName =
    document.getElementById(
        "topbarName"
    );

const topbarRole =
    document.getElementById(
        "topbarRole"
    );

const topbarAvatar =
    document.getElementById(
        "topbarAvatar"
    );


const welcomeName =
    document.getElementById(
        "welcomeName"
    );

const weatherLocation =
    document.getElementById(
        "weatherLocation"
    );

/* ========================================
LIVE WEATHER
======================================== */

const temperatureElement =
    document.getElementById(
        "temperature"
    );


const weatherLocationElement =
    document.getElementById(
        "weatherLocation"
    );


const weatherCard =
    document.querySelector(
        ".weather-card"
    );


/* ========================================
   TANZANIA REGION COORDINATES
======================================== */

const regionCoordinates = {

    "Dodoma": {
        latitude: -6.1630,
        longitude: 35.7516
    },

    "Dar es Salaam": {
        latitude: -6.7924,
        longitude: 39.2083
    },

    "Arusha": {
        latitude: -3.3869,
        longitude: 36.6830
    },

    "Morogoro": {
        latitude: -6.8278,
        longitude: 37.6591
    },

    "Mbeya": {
        latitude: -8.9094,
        longitude: 33.4608
    },

    "Mwanza": {
        latitude: -2.5164,
        longitude: 32.9175
    },

    "Tanga": {
        latitude: -5.0689,
        longitude: 39.0982
    },

    "Iringa": {
        latitude: -7.7694,
        longitude: 35.6914
    },

    "Kilimanjaro": {
        latitude: -3.0674,
        longitude: 37.3556
    },

    "Ruvuma": {
        latitude: -10.6833,
        longitude: 35.6500
    }

};


/* ========================================
   WEATHER DESCRIPTION
======================================== */

function getWeatherDescription(
    code
) {

    const weatherCodes = {

        0:
            "Clear sky",

        1:
            "Mainly clear",

        2:
            "Partly cloudy",

        3:
            "Overcast",

        45:
            "Foggy",

        48:
            "Foggy",

        51:
            "Light drizzle",

        53:
            "Drizzle",

        55:
            "Heavy drizzle",

        61:
            "Light rain",

        63:
            "Moderate rain",

        65:
            "Heavy rain",

        71:
            "Light snow",

        73:
            "Snow",

        75:
            "Heavy snow",

        80:
            "Rain showers",

        81:
            "Rain showers",

        82:
            "Heavy rain showers",

        95:
            "Thunderstorm",

        96:
            "Thunderstorm with hail",

        99:
            "Heavy thunderstorm"

    };


    return (
        weatherCodes[code] ||
        "Unknown conditions"
    );

}


/* ========================================
   WEATHER ICON
======================================== */

function getWeatherIcon(
    code
) {

    if (code === 0) {

        return "☀️";

    }

    if (
        code === 1 ||
        code === 2
    ) {

        return "⛅";

    }

    if (code === 3) {

        return "☁️";

    }

    if (
        code === 45 ||
        code === 48
    ) {

        return "🌫️";

    }

    if (
        code >= 51 &&
        code <= 67
    ) {

        return "🌧️";

    }

    if (
        code >= 80 &&
        code <= 82
    ) {

        return "🌦️";

    }

    if (
        code >= 95
    ) {

        return "⛈️";

    }

    return "🌤️";

}


/* ========================================
   LOAD WEATHER
======================================== */

async function loadWeather() {

    const location =
        currentUser.location;


    if (
        !location ||
        !regionCoordinates[location]
    ) {

        console.log(
            "No valid location found."
        );

        return;

    }


    const coordinates =
        regionCoordinates[
        location
        ];


    const url =
        "https://api.open-meteo.com/v1/forecast" +
        "?latitude=" +
        coordinates.latitude +
        "&longitude=" +
        coordinates.longitude +
        "&current=" +
        "temperature_2m," +
        "relative_humidity_2m," +
        "precipitation," +
        "weather_code," +
        "wind_speed_10m" +
        "&hourly=" +
        "precipitation_probability" +
        "&daily=" +
        "weather_code," +
        "temperature_2m_max," +
        "temperature_2m_min," +
        "precipitation_probability_max" +
        "&timezone=auto";


    try {

        const response =
            await fetch(url);


        if (!response.ok) {

            throw new Error(
                "Weather request failed."
            );

        }


        const data =
            await response.json();


        const current =
            data.current;

        displayForecast(
            data.daily
        );


        /* ================================
           CURRENT CONDITIONS
        ================================= */


        const temperature =
            Math.round(
                current.temperature_2m
            );


        const humidity =
            current.relative_humidity_2m;


        const windSpeed =
            Math.round(
                current.wind_speed_10m
            );


        const weatherCode =
            current.weather_code;


        const description =
            getWeatherDescription(
                weatherCode
            );


        const icon =
            getWeatherIcon(
                weatherCode
            );


        /* ================================
           RAIN PROBABILITY
        ================================= */

        const currentHour =
            new Date()
                .getHours();


        const rainProbability =
            data.hourly
                .precipitation_probability[
            currentHour
            ];


        /* ================================
           UPDATE DASHBOARD
        ================================= */

        temperatureElement.textContent =
            temperature + "°C";


        weatherLocationElement.textContent =
            location +
            ", Tanzania";


        const weatherIcon =
            document.querySelector(
                ".weather-icon"
            );


        weatherIcon.textContent =
            icon;


        const weatherDescription =
            document.querySelector(
                ".weather-main span"
            );


        weatherDescription.textContent =
            description;


        const weatherDetails =
            document.querySelectorAll(
                ".weather-details strong"
            );


        weatherDetails[0].textContent =
            humidity + "%";


        weatherDetails[1].textContent =
            rainProbability + "%";


        weatherDetails[2].textContent =
            windSpeed + " km/h";


        console.log(
            "Weather loaded:",
            data
        );

    }
    catch (error) {

        console.error(
            "Weather error:",
            error
        );

        const weatherDescription =
            document.querySelector(
                ".weather-main span"
            );


        weatherDescription.textContent =
            "Weather unavailable";

    }

}


/* ========================================
   START WEATHER
======================================== */

loadWeather();


/* ========================================
   7-DAY FORECAST
======================================== */

function displayForecast(
    daily
) {

    const forecastList =
        document.getElementById(
            "forecastList"
        );


    forecastList.innerHTML = "";


    for (
        let i = 0;
        i < 7;
        i++
    ) {

        const date =
            new Date(
                daily.time[i]
            );


        const dayName =
            date.toLocaleDateString(
                "en-US",
                {
                    weekday: "short"
                }
            );


        const weatherCode =
            daily.weather_code[i];


        const icon =
            getWeatherIcon(
                weatherCode
            );


        const maximum =
            Math.round(
                daily.temperature_2m_max[i]
            );


        const minimum =
            Math.round(
                daily.temperature_2m_min[i]
            );


        const rain =
            daily
                .precipitation_probability_max[i];


        const day =
            document.createElement(
                "div"
            );


        day.className =
            "forecast-day";


        day.innerHTML = `

            <span class="forecast-day-name">
                ${dayName}
            </span>

            <span class="forecast-icon">
                ${icon}
            </span>

            <span class="forecast-temperature">
                ${maximum}° / ${minimum}°
            </span>

            <span class="forecast-rain">
                🌧 ${rain}%
            </span>

        `;


        forecastList.appendChild(
            day
        );

    }

}

/* ========================================
TIME-BASED GREETING
======================================== */

const welcomeHeading =
    document.querySelector(
        ".dashboard-welcome h1"
    );


function getGreeting() {

    const hour =
        new Date().getHours();


    if (hour >= 5 && hour < 12) {

        return "Good morning";

    }

    if (hour >= 12 && hour < 18) {

        return "Good afternoon";

    }

    return "Good evening";

}


/* ========================================
   UPDATE GREETING
======================================== */

welcomeHeading.innerHTML =
    getGreeting() +
    ", <span id=\"welcomeName\">" +
    currentUser.name +
    "</span> 👋";

/* ========================================
   FORMAT ACCOUNT TYPE
======================================== */

function formatAccountType(
    accountType
) {

    if (
        accountType === "farmer"
    ) {

        return "Farmer / Seller";

    }


    if (
        accountType === "buyer"
    ) {

        return "Buyer";

    }


    return "User";

}


/* ========================================
   GET USER INITIAL
======================================== */

function getUserInitial(
    name
) {

    if (!name) {

        return "U";

    }


    return name
        .charAt(0)
        .toUpperCase();

}


/* ========================================
   DISPLAY USER
======================================== */

const formattedRole =
    formatAccountType(
        currentUser.accountType
    );

/* ========================================
USER LOCATION
======================================== */

if (currentUser.location) {

    weatherLocation.textContent =
        currentUser.location +
        ", Tanzania";

}


const userInitial =
    getUserInitial(
        currentUser.name
    );


sidebarName.textContent =
    currentUser.name;

sidebarRole.textContent =
    formattedRole;

sidebarAvatar.textContent =
    userInitial;


topbarName.textContent =
    currentUser.name;

topbarRole.textContent =
    formattedRole;

topbarAvatar.textContent =
    userInitial;


welcomeName.textContent =
    currentUser.name;


/* ========================================
   CURRENT DATE
======================================== */

const currentDate =
    document.getElementById(
        "currentDate"
    );


const today =
    new Date();


currentDate.textContent =
    today.toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );


/* ========================================
   BUYER / FARMER DASHBOARD
======================================== */

const farmerOnlyElements =
    document.querySelectorAll(
        ".farmer-only"
    );


if (
    currentUser.accountType ===
    "farmer"
) {

    farmerOnlyElements.forEach(
        function (element) {

            element.style.display =
                "";

        }
    );

}
else {

    farmerOnlyElements.forEach(
        function (element) {

            element.style.display =
                "none";

        }
    );

}


/* ========================================
   TEMPORARY DASHBOARD DATA
======================================== */


/*
   These are temporary values.

   Later Django + MySQL will provide
   the real information.
*/


const dashboardData = {

    buyer: {

        orders: 4,

        cart: 2,

        products: 0

    },

    farmer: {

        orders: 8,

        cart: 1,

        products: 12

    }

};


const userData =
    dashboardData[
    currentUser.accountType
    ] ||
    dashboardData.buyer;


/* ========================================
   UPDATE STATISTICS
======================================== */

document.getElementById(
    "orderCount"
).textContent =
    userData.orders;


document.getElementById(
    "cartCount"
).textContent =
    userData.cart;


document.getElementById(
    "productCount"
).textContent =
    userData.products;


/* ========================================
   MARKET DATA
======================================== */

const marketData = {

    maize: {

        Dodoma: 850,

        Morogoro: 1000,

        Arusha: 1150,

        Mbeya: 950,

        "Dar es Salaam": 1300

    },

    rice: {

        Dodoma: 1800,

        Morogoro: 2100,

        Arusha: 2300,

        Mbeya: 2000,

        "Dar es Salaam": 2500

    },

    tomatoes: {

        Dodoma: 1200,

        Morogoro: 1500,

        Arusha: 1800,

        Mbeya: 1400,

        "Dar es Salaam": 2200

    },

    potatoes: {

        Dodoma: 900,

        Morogoro: 1100,

        Arusha: 1300,

        Mbeya: 1000,

        "Dar es Salaam": 1600

    }

};


/* ========================================
   MARKET CHART
======================================== */

const marketChart =
    document.getElementById(
        "marketChart"
    );


const marketProduct =
    document.getElementById(
        "marketProduct"
    );


function createMarketChart(
    product
) {

    marketChart.innerHTML = "";


    const data =
        marketData[product];


    const entries =
        Object.entries(data);


    const values =
        Object.values(data);


    const maximum =
        Math.max(
            ...values
        );


    const minimum =
        Math.min(
            ...values
        );


    /* =================================
       FIND HIGHEST
    ================================= */

    const highest =
        entries.reduce(
            function (
                highest,
                current
            ) {

                return current[1] >
                    highest[1]
                    ? current
                    : highest;

            }
        );


    /* =================================
       FIND LOWEST
    ================================= */

    const lowest =
        entries.reduce(
            function (
                lowest,
                current
            ) {

                return current[1] <
                    lowest[1]
                    ? current
                    : lowest;

            }
        );


    /* =================================
       PRICE DIFFERENCE
    ================================= */

    const difference =
        highest[1] -
        lowest[1];


    /* =================================
       UPDATE SUMMARY
    ================================= */

    document.getElementById(
        "highestPrice"
    ).textContent =
        "TSh " +
        highest[1].toLocaleString();


    document.getElementById(
        "highestRegion"
    ).textContent =
        highest[0];


    document.getElementById(
        "lowestPrice"
    ).textContent =
        "TSh " +
        lowest[1].toLocaleString();


    document.getElementById(
        "lowestRegion"
    ).textContent =
        lowest[0];


    document.getElementById(
        "priceDifference"
    ).textContent =
        "TSh " +
        difference.toLocaleString();


    /* =================================
       CREATE GRAPH BARS
    ================================= */

    entries.forEach(
        function (
            [region, price]
        ) {

            const bar =
                document.createElement(
                    "div"
                );


            bar.className =
                "chart-bar";


            const height =
                (price / maximum) *
                100;


            bar.style.height =
                height + "%";


            bar.title =
                region +
                ": TSh " +
                price.toLocaleString() +
                " / kg";


            const value =
                document.createElement(
                    "span"
                );


            value.className =
                "chart-value";


            value.textContent =
                price.toLocaleString();


            bar.appendChild(
                value
            );


            marketChart.appendChild(
                bar
            );

        }
    );

}


/* ========================================
   PRODUCT CHANGE
======================================== */

marketProduct.addEventListener(
    "change",
    function () {

        createMarketChart(
            marketProduct.value
        );

    }
);


/* ========================================
   INITIAL MARKET CHART
======================================== */

createMarketChart(
    "maize"
);


/* ========================================
   LOGOUT
======================================== */

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


logoutButton.addEventListener(
    "click",
    function () {

        const confirmLogout =
            confirm(
                "Are you sure you want to logout?"
            );


        if (!confirmLogout) {

            return;

        }


        localStorage.removeItem(
            "agriConnectCurrentUser"
        );


        window.location.href =
            "auth.html?mode=login";

    }
);


/* ========================================
   SIDEBAR NAVIGATION
======================================== */

const navLinks =
    document.querySelectorAll(
        ".dashboard-nav-link"
    );


navLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function (event) {

                /*
                   Only prevent default for
                   dashboard sections.

                   Marketplace link should
                   still work normally.
                */

                const section =
                    link.dataset.section;


                if (!section) {

                    return;

                }


                event.preventDefault();


                navLinks.forEach(
                    function (item) {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                link.classList.add(
                    "active"
                );


                console.log(
                    "Dashboard section:",
                    section
                );

            }
        );

    }
);


/* ========================================
   MOBILE SIDEBAR
======================================== */

const mobileMenu =
    document.querySelector(
        ".mobile-menu"
    );

const sidebar =
    document.querySelector(
        ".dashboard-sidebar"
    );


if (
    mobileMenu
) {

    mobileMenu.addEventListener(
        "click",
        function () {

            sidebar.classList.toggle(
                "open"
            );

        }
    );

}