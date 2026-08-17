/* ========================================
   AGRICONNECT MARKETPLACE
======================================== */


/* ========================================
   GET HTML ELEMENTS
======================================== */

const searchInput =
    document.getElementById("productSearch");

const products =
    document.querySelectorAll(".market-product");

const productCount =
    document.getElementById("productCount");

const categoryFilters =
    document.querySelectorAll(".category-filter");

const locationFilter =
    document.getElementById("locationFilter");

const minPrice =
    document.getElementById("minPrice");

const maxPrice =
    document.getElementById("maxPrice");

const sortProducts =
    document.getElementById("sortProducts");

const clearFilters =
    document.getElementById("clearFilters");

const productsGrid =
    document.getElementById("productsGrid");


/* ========================================
   MAIN FILTER FUNCTION
======================================== */

function filterProducts() {

    /* -------------------------------
       SEARCH
    ------------------------------- */

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    /* -------------------------------
       CATEGORY
    ------------------------------- */

    const selectedCategories = [];

    categoryFilters.forEach(function (filter) {

        if (filter.checked) {

            selectedCategories.push(
                filter.value
            );

        }

    });


    /* -------------------------------
       LOCATION
    ------------------------------- */

    const selectedLocation =
        locationFilter.value;


    /* -------------------------------
       PRICE
    ------------------------------- */

    const minimumPrice =
        Number(minPrice.value) || 0;

    const maximumPrice =
        Number(maxPrice.value) || Infinity;


    /* -------------------------------
       FILTER PRODUCTS
    ------------------------------- */

    let visibleProducts = 0;


    products.forEach(function (product) {

        const productName =
            product
                .querySelector("h3")
                .textContent
                .toLowerCase();


        const productDescription =
            product
                .querySelector(
                    ".product-content > p"
                )
                .textContent
                .toLowerCase();


        const productCategory =
            product.dataset.category;


        const productLocation =
            product.dataset.location;


        const productPrice =
            Number(product.dataset.price);


        /* SEARCH */

        const matchesSearch =
            productName.includes(searchText) ||
            productDescription.includes(searchText);


        /* CATEGORY */

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(
                productCategory
            );


        /* LOCATION */

        const matchesLocation =
            selectedLocation === "all" ||
            selectedLocation === productLocation;


        /* PRICE */

        const matchesPrice =
            productPrice >= minimumPrice &&
            productPrice <= maximumPrice;


        /* FINAL RESULT */

        if (
            matchesSearch &&
            matchesCategory &&
            matchesLocation &&
            matchesPrice
        ) {

            product.style.display = "";

            visibleProducts++;

        } else {

            product.style.display = "none";

        }

    });


    /* -------------------------------
       UPDATE PRODUCT COUNT
    ------------------------------- */

    productCount.textContent =
        visibleProducts +
        (visibleProducts === 1
            ? " product available"
            : " products available");

}


/* ========================================
   SEARCH EVENT
======================================== */

searchInput.addEventListener(
    "input",
    function () {

        filterProducts();

    }
);


/* ========================================
   CATEGORY EVENTS
======================================== */

categoryFilters.forEach(function (filter) {

    filter.addEventListener(
        "change",
        function () {

            filterProducts();

        }
    );

});


/* ========================================
   LOCATION EVENT
======================================== */

locationFilter.addEventListener(
    "change",
    function () {

        filterProducts();

    }
);


/* ========================================
   PRICE EVENTS
======================================== */

minPrice.addEventListener(
    "input",
    function () {

        filterProducts();

    }
);


maxPrice.addEventListener(
    "input",
    function () {

        filterProducts();

    }
);


/* ========================================
   SORT PRODUCTS
======================================== */

sortProducts.addEventListener(
    "change",
    function () {

        const productsArray =
            Array.from(products);


        const sortValue =
            sortProducts.value;


        productsArray.sort(
            function (a, b) {

                const priceA =
                    Number(a.dataset.price);

                const priceB =
                    Number(b.dataset.price);


                if (sortValue === "low") {

                    return priceA - priceB;

                }


                if (sortValue === "high") {

                    return priceB - priceA;

                }


                return 0;

            }
        );


        productsArray.forEach(
            function (product) {

                productsGrid.appendChild(
                    product
                );

            }
        );

    }
);


/* ========================================
   CLEAR ALL FILTERS
======================================== */

clearFilters.addEventListener(
    "click",
    function () {

        /* Clear search */

        searchInput.value = "";


        /* Clear categories */

        categoryFilters.forEach(
            function (filter) {

                filter.checked = false;

            }
        );


        /* Reset location */

        locationFilter.value = "all";


        /* Clear price */

        minPrice.value = "";

        maxPrice.value = "";


        /* Reset sorting */

        sortProducts.value = "default";


        /* Show all products */

        products.forEach(
            function (product) {

                product.style.display = "";

            }
        );


        /* Update count */

        productCount.textContent =
            products.length +
            " products available";

    }
);