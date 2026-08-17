/* ========================================
   AGRICONNECT SHOPPING CART
======================================== */


/* ========================================
   GET HTML ELEMENTS
======================================== */

const cartItems =
    document.getElementById(
        "cartItems"
    );

const emptyCart =
    document.getElementById(
        "emptyCart"
    );

const cartItemCount =
    document.getElementById(
        "cartItemCount"
    );

const subtotalElement =
    document.getElementById(
        "subtotal"
    );

const deliveryElement =
    document.getElementById(
        "delivery"
    );

const cartTotal =
    document.getElementById(
        "cartTotal"
    );

const checkoutBtn =
    document.getElementById(
        "checkoutBtn"
    );


/* ========================================
   GET CART
======================================== */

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


/* ========================================
   SAVE CART
======================================== */

function saveCart(cart) {

    localStorage.setItem(
        "agriConnectCart",
        JSON.stringify(cart)
    );

}


/* ========================================
   DISPLAY CART
======================================== */

function displayCart() {

    const cart =
        getCart();


    /*
       Clear current products.
    */

    cartItems.innerHTML = "";


    /*
       Empty cart
    */

    if (cart.length === 0) {

        emptyCart.style.display =
            "block";

        cartItemCount.textContent =
            "0 products";

        updateSummary([]);

        return;

    }


    emptyCart.style.display =
        "none";


    let totalItems = 0;


    cart.forEach(
        function (item, index) {

            totalItems +=
                item.quantity;


            const itemElement =
                document.createElement(
                    "div"
                );


            itemElement.className =
                "cart-item";


            itemElement.innerHTML = `

                <div class="cart-item-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                </div>


                <div class="cart-item-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        TSh ${item.price.toLocaleString()} / kg
                    </p>

                    <span class="cart-item-location">
                        📍 ${item.location}
                    </span>

                </div>


                <div class="cart-item-price">

                    <strong>
                        TSh ${(item.price * item.quantity).toLocaleString()}
                    </strong>


                    <div class="cart-quantity">

                        <button
                            class="decrease-cart"
                            data-index="${index}"
                        >
                            −
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            class="increase-cart"
                            data-index="${index}"
                        >
                            +
                        </button>

                    </div>


                    <button
                        class="remove-item"
                        data-index="${index}"
                    >
                        Remove
                    </button>

                </div>

            `;


            cartItems.appendChild(
                itemElement
            );

        }
    );


    cartItemCount.textContent =
        totalItems +
        (
            totalItems === 1
                ? " product"
                : " products"
        );


    updateSummary(cart);


    setupCartButtons();

}


/* ========================================
   UPDATE SUMMARY
======================================== */

function updateSummary(cart) {

    let subtotal = 0;


    cart.forEach(
        function (item) {

            subtotal +=
                item.price *
                item.quantity;

        }
    );


    /*
       For now we use a simple
       fixed delivery charge.

       Later we'll calculate it
       based on location.
    */

    const delivery =
        cart.length > 0
            ? 2000
            : 0;


    const total =
        subtotal + delivery;


    subtotalElement.textContent =
        "TSh " +
        subtotal.toLocaleString();


    deliveryElement.textContent =
        "TSh " +
        delivery.toLocaleString();


    cartTotal.textContent =
        "TSh " +
        total.toLocaleString();

}


/* ========================================
   CART BUTTONS
======================================== */

function setupCartButtons() {

    /*
       Increase quantity
    */

    document
        .querySelectorAll(
            ".increase-cart"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                button.dataset.index
                            );


                        const cart =
                            getCart();


                        cart[index].quantity++;


                        saveCart(cart);

                        displayCart();

                    }
                );

            }
        );


    /*
       Decrease quantity
    */

    document
        .querySelectorAll(
            ".decrease-cart"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                button.dataset.index
                            );


                        const cart =
                            getCart();


                        if (
                            cart[index].quantity > 1
                        ) {

                            cart[index].quantity--;

                        }


                        saveCart(cart);

                        displayCart();

                    }
                );

            }
        );


    /*
       Remove product
    */

    document
        .querySelectorAll(
            ".remove-item"
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        const index =
                            Number(
                                button.dataset.index
                            );


                        const cart =
                            getCart();


                        cart.splice(
                            index,
                            1
                        );


                        saveCart(cart);

                        displayCart();

                    }
                );

            }
        );

}


/* ========================================
   CHECKOUT BUTTON
======================================== */

checkoutBtn.addEventListener(
    "click",
    function () {

        const cart =
            getCart();

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }

        window.location.href =
            "checkout.html";

    }
);


/* ========================================
   LOAD CART
======================================== */

displayCart();