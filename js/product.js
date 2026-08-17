/* ========================================
   AGRICONNECT PRODUCT PAGE
======================================== */


/* ========================================
   PRODUCT DATA
======================================== */

const products = {

    maize: {
        name: "Premium Maize",
        category: "GRAINS",
        price: 1200,
        location: "Dodoma, Tanzania",
        available: 500,
        seller: "John Farm",
        rating: "4.9",
        reviews: 24,

        description:
            "High-quality maize sourced directly from farmers in Dodoma. Carefully harvested and stored to maintain freshness and quality.",

        images: [
            "images/maize.jpg",
            "images/maize-2.jpg",
            "images/maize-3.jpg",
            "images/maize-4.jpg"
        ]
    },

    rice: {
        name: "Quality Rice",
        category: "GRAINS",
        price: 2500,
        location: "Morogoro, Tanzania",
        available: 300,
        seller: "Morogoro Rice Farm",
        rating: "4.8",
        reviews: 18,

        description:
            "Quality rice carefully selected from trusted farmers in Morogoro.",

        images: [
            "images/rice.jpg",
            "images/rice-2.jpg",
            "images/rice-3.jpg",
            "images/rice-4.jpg"
        ]
    },

    beans: {
        name: "Red Beans",
        category: "LEGUMES",
        price: 2000,
        location: "Arusha, Tanzania",
        available: 250,
        seller: "Arusha Farmers",
        rating: "4.7",
        reviews: 15,

        description:
            "Fresh and nutritious red beans produced by farmers in Arusha.",

        images: [
            "images/beans.jpg",
            "images/beans-2.jpg",
            "images/beans-3.jpg",
            "images/beans-4.jpg"
        ]
    },

    sunflower: {
        name: "Sunflower",
        category: "CASH CROPS",
        price: 1800,
        location: "Dodoma, Tanzania",
        available: 400,
        seller: "Dodoma Sunflower Farm",
        rating: "4.8",
        reviews: 21,

        description:
            "Quality sunflower seeds suitable for processing and commercial use.",

        images: [
            "images/sunflower.jpg",
            "images/sunflower-2.jpg",
            "images/sunflower-3.jpg",
            "images/sunflower-4.jpg"
        ]
    },

    tomatoes: {
        name: "Fresh Tomatoes",
        category: "VEGETABLES",
        price: 1500,
        location: "Mbeya, Tanzania",
        available: 200,
        seller: "Mbeya Fresh Farms",
        rating: "4.6",
        reviews: 12,

        description:
            "Fresh farm-grown tomatoes harvested and supplied directly from farmers in Mbeya.",

        images: [
            "images/tomatoes.jpg",
            "images/tomatoes-2.jpg",
            "images/tomatoes-3.jpg",
            "images/tomatoes-4.jpg"
        ]
    },

    onions: {
        name: "Red Onions",
        category: "VEGETABLES",
        price: 1800,
        location: "Iringa, Tanzania",
        available: 350,
        seller: "Iringa Onion Farm",
        rating: "4.7",
        reviews: 16,

        description:
            "Fresh red onions produced by local farmers in Iringa.",

        images: [
            "images/onions.jpg",
            "images/onions-2.jpg",
            "images/onions-3.jpg",
            "images/onions-4.jpg"
        ]
    },

    avocado: {
        name: "Fresh Avocado",
        category: "FRUITS",
        price: 2500,
        location: "Arusha, Tanzania",
        available: 180,
        seller: "Arusha Avocado Farm",
        rating: "4.9",
        reviews: 27,

        description:
            "Premium fresh avocados carefully harvested from farms in Arusha.",

        images: [
            "images/avocado.jpg",
            "images/avocado-2.jpg",
            "images/avocado-3.jpg",
            "images/avocado-4.jpg"
        ]
    },

    banana: {
        name: "Fresh Bananas",
        category: "FRUITS",
        price: 2200,
        location: "Morogoro, Tanzania",
        available: 280,
        seller: "Morogoro Banana Farm",
        rating: "4.7",
        reviews: 19,

        description:
            "Naturally grown fresh bananas supplied directly from farmers in Morogoro.",

        images: [
            "images/banana.jpg",
            "images/banana-2.jpg",
            "images/banana-3.jpg",
            "images/banana-4.jpg"
        ]
    }

};


/* ========================================
   GET PRODUCT FROM URL
======================================== */

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const productId =
    urlParams.get("id");

const product =
    products[productId] || products.maize;


/* ========================================
   UPDATE PRODUCT INFORMATION
======================================== */

document.title =
    product.name + " | AgriConnect";

document.querySelector(
    ".product-category"
).textContent =
    product.category;

document.querySelector(
    ".product-details h1"
).textContent =
    product.name;

document.querySelector(
    ".product-price strong"
).textContent =
    "TSh " +
    product.price.toLocaleString();

document.querySelector(
    ".availability span:last-child"
).textContent =
    product.available +
    " kg available";

document.querySelector(
    ".product-description"
).textContent =
    product.description;

document.querySelector(
    ".product-info-row strong"
).textContent =
    product.location;

document.querySelector(
    ".seller-card strong"
).textContent =
    product.seller;

document.querySelector(
    ".seller-card span"
).textContent =
    "⭐ " +
    product.rating +
    " Seller Rating";

document.querySelector(
    ".product-rating strong"
).textContent =
    product.rating;

document.querySelector(
    ".product-rating span:last-child"
).textContent =
    "(" +
    product.reviews +
    " reviews)";


/* ========================================
   IMAGE SLIDESHOW
======================================== */

const mainProductImage =
    document.getElementById(
        "mainProductImage"
    );

const previousBtn =
    document.getElementById(
        "previousBtn"
    );

const nextBtn =
    document.getElementById(
        "nextBtn"
    );

const imageCounter =
    document.getElementById(
        "imageCounter"
    );

const thumbnails =
    document.querySelectorAll(
        ".thumbnail"
    );

let currentImage = 0;


function showImage(index) {

    if (index < 0) {

        currentImage =
            product.images.length - 1;

    } else if (
        index >= product.images.length
    ) {

        currentImage = 0;

    } else {

        currentImage = index;

    }


    mainProductImage.src =
        product.images[currentImage];


    imageCounter.textContent =
        (currentImage + 1) +
        " / " +
        product.images.length;


    thumbnails.forEach(
        function (thumbnail, index) {

            thumbnail.classList.toggle(
                "active",
                index === currentImage
            );

        }
    );

}


/* ========================================
   UPDATE THUMBNAILS
======================================== */

thumbnails.forEach(
    function (thumbnail, index) {

        const image =
            thumbnail.querySelector("img");

        image.src =
            product.images[index];

        image.alt =
            product.name +
            " image " +
            (index + 1);

    }
);


/* ========================================
   SLIDESHOW BUTTONS
======================================== */

nextBtn.addEventListener(
    "click",
    function () {

        showImage(currentImage + 1);

        resetSlideshow();

    }
);


previousBtn.addEventListener(
    "click",
    function () {

        showImage(currentImage - 1);

        resetSlideshow();

    }
);


/* ========================================
   THUMBNAILS
======================================== */

thumbnails.forEach(
    function (thumbnail) {

        thumbnail.addEventListener(
            "click",
            function () {

                const index =
                    Number(
                        thumbnail.dataset.index
                    );

                showImage(index);

                resetSlideshow();

            }
        );

    }
);


/* ========================================
   AUTOMATIC SLIDESHOW
======================================== */

let slideshow =
    setInterval(
        function () {

            showImage(currentImage + 1);

        },
        5000
    );


function resetSlideshow() {

    clearInterval(slideshow);

    slideshow =
        setInterval(
            function () {

                showImage(currentImage + 1);

            },
            5000
        );

}


/* ========================================
   QUANTITY
======================================== */

let quantity = 1;

const decreaseQuantity =
    document.getElementById(
        "decreaseQuantity"
    );

const increaseQuantity =
    document.getElementById(
        "increaseQuantity"
    );

const quantityDisplay =
    document.getElementById(
        "quantity"
    );

const totalPrice =
    document.getElementById(
        "totalPrice"
    );


function updateTotal() {

    quantityDisplay.textContent =
        quantity;


    const total =
        product.price * quantity;


    totalPrice.textContent =
        "TSh " +
        total.toLocaleString();

}


increaseQuantity.addEventListener(
    "click",
    function () {

        if (
            quantity <
            product.available
        ) {

            quantity++;

            updateTotal();

        }

    }
);


decreaseQuantity.addEventListener(
    "click",
    function () {

        if (quantity > 1) {

            quantity--;

            updateTotal();

        }

    }
);


/* ========================================
   CART
======================================== */


/*
   Get the existing cart from
   the browser.

   If there is no cart yet,
   create an empty array.
*/

function getCart() {

    const savedCart =
        localStorage.getItem(
            "agriConnectCart"
        );


    if (savedCart) {

        return JSON.parse(savedCart);

    }


    return [];

}


/*
   Save cart to browser.
*/

function saveCart(cart) {

    localStorage.setItem(
        "agriConnectCart",
        JSON.stringify(cart)
    );

}


/* ========================================
   ADD PRODUCT TO CART
======================================== */

const addCartBtn =
    document.getElementById(
        "addCartBtn"
    );


addCartBtn.addEventListener(
    "click",
    function () {

        const cart =
            getCart();


        /*
           Check whether the product
           is already in the cart.
        */

        const existingProduct =
            cart.find(
                function (item) {

                    return item.id === productId;

                }
            );


        if (existingProduct) {

            existingProduct.quantity +=
                quantity;

        } else {

            cart.push({

                id: productId,

                name: product.name,

                price: product.price,

                location: product.location,

                seller: product.seller,

                image: product.images[0],

                quantity: quantity

            });

        }


        saveCart(cart);


        /*
           Send user to cart.
        */

        window.location.href =
            "cart.html";

    }
);


/* ========================================
   INITIALIZE
======================================== */

showImage(0);

updateTotal();