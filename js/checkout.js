/* ========================================
   AGRICONNECT CHECKOUT
======================================== */


/* ========================================
   GET CART
======================================== */

function getCart() {

    const savedCart =
        localStorage.getItem("agriConnectCart");

    if (savedCart) {
        return JSON.parse(savedCart);
    }

    return [];
}


/* ========================================
   GET HTML ELEMENTS
======================================== */

const checkoutItems =
    document.getElementById("checkoutItems");

const checkoutSubtotal =
    document.getElementById("checkoutSubtotal");

const checkoutDelivery =
    document.getElementById("checkoutDelivery");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const placeOrderBtn =
    document.getElementById("placeOrderBtn");


/* ========================================
   DISPLAY ORDER
======================================== */

function displayOrder() {

    const cart = getCart();

    checkoutItems.innerHTML = "";


    /* -------------------------------
       CHECK EMPTY CART
    ------------------------------- */

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p class="empty-checkout">
                Your cart is empty.
            </p>
        `;

        checkoutSubtotal.textContent = "TSh 0";
        checkoutDelivery.textContent = "TSh 0";
        checkoutTotal.textContent = "TSh 0";

        placeOrderBtn.disabled = true;

        return;
    }


    placeOrderBtn.disabled = false;


    /* -------------------------------
       DISPLAY PRODUCTS
    ------------------------------- */

    cart.forEach(function (item) {

        const itemElement =
            document.createElement("div");

        itemElement.className =
            "checkout-item";


        itemElement.innerHTML = `

            <div class="checkout-item-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

            </div>


            <div class="checkout-item-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ${item.quantity} kg ×
                    TSh ${item.price.toLocaleString()}
                </p>

            </div>


            <strong class="checkout-item-price">

                TSh
                ${(item.price * item.quantity)
                .toLocaleString()}

            </strong>

        `;


        checkoutItems.appendChild(
            itemElement
        );

    });


    /* ========================================
       CALCULATE TOTALS
    ======================================== */

    let subtotal = 0;


    cart.forEach(function (item) {

        subtotal +=
            item.price *
            item.quantity;

    });


    const delivery = 2000;

    const total =
        subtotal + delivery;


    checkoutSubtotal.textContent =
        "TSh " +
        subtotal.toLocaleString();


    checkoutDelivery.textContent =
        "TSh " +
        delivery.toLocaleString();


    checkoutTotal.textContent =
        "TSh " +
        total.toLocaleString();

}


/* ========================================
   FORM VALIDATION
======================================== */

function validateForm() {

    const fullName =
        document.getElementById(
            "fullName"
        ).value.trim();


    const phone =
        document.getElementById(
            "phone"
        ).value.trim();


    const region =
        document.getElementById(
            "region"
        ).value;


    const district =
        document.getElementById(
            "district"
        ).value.trim();


    const address =
        document.getElementById(
            "address"
        ).value.trim();


    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    const terms =
        document.getElementById(
            "terms"
        ).checked;


    /* ========================================
       NAME
    ======================================== */

    if (fullName === "") {

        alert(
            "Please enter your full name."
        );

        return false;
    }


    /* ========================================
       PHONE
    ======================================== */

    if (phone === "") {

        alert(
            "Please enter your phone number."
        );

        return false;
    }


    /*
       Basic Tanzanian phone validation.

       Accepts:

       07XXXXXXXX
       06XXXXXXXX
       2557XXXXXXXX
       2556XXXXXXXX
    */

    const phonePattern =
        /^(0[67][0-9]{8}|255[67][0-9]{8})$/;


    if (!phonePattern.test(phone)) {

        alert(
            "Please enter a valid Tanzanian phone number."
        );

        return false;
    }


    /* ========================================
       REGION
    ======================================== */

    if (region === "") {

        alert(
            "Please select your region."
        );

        return false;
    }


    /* ========================================
       DISTRICT
    ======================================== */

    if (district === "") {

        alert(
            "Please enter your district."
        );

        return false;
    }


    /* ========================================
       ADDRESS
    ======================================== */

    if (address === "") {

        alert(
            "Please enter your delivery address."
        );

        return false;
    }


    /* ========================================
       PAYMENT
    ======================================== */

    if (!payment) {

        alert(
            "Please select a payment method."
        );

        return false;
    }


    /* ========================================
       TERMS
    ======================================== */

    if (!terms) {

        alert(
            "Please agree to the Terms and Conditions."
        );

        return false;
    }


    return true;
}


/* ========================================
   PLACE ORDER
======================================== */

placeOrderBtn.addEventListener(
    "click",
    function () {

        const cart =
            getCart();


        /* Check cart */

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;
        }


        /* Validate form */

        if (!validateForm()) {

            return;
        }


        /* Get customer information */

        const customer = {

            fullName:
                document.getElementById(
                    "fullName"
                ).value.trim(),

            phone:
                document.getElementById(
                    "phone"
                ).value.trim(),

            email:
                document.getElementById(
                    "email"
                ).value.trim(),

            region:
                document.getElementById(
                    "region"
                ).value,

            district:
                document.getElementById(
                    "district"
                ).value.trim(),

            address:
                document.getElementById(
                    "address"
                ).value.trim(),

            deliveryNotes:
                document.getElementById(
                    "deliveryNotes"
                ).value.trim(),

            payment:
                document.querySelector(
                    'input[name="payment"]:checked'
                ).value

        };


        /* ========================================
           CREATE ORDER
        ======================================== */

        const order = {

            id:
                "AGR-" +
                Date.now(),

            customer:
                customer,

            products:
                cart,

            createdAt:
                new Date().toISOString()

        };


        /* ========================================
           SAVE ORDER
        ======================================== */

        localStorage.setItem(
            "agriConnectLastOrder",
            JSON.stringify(order)
        );


        /* ========================================
           CLEAR CART
        ======================================== */

        localStorage.removeItem(
            "agriConnectCart"
        );


        /* ========================================
           TEMPORARY SUCCESS MESSAGE
        ======================================== */

        alert(
            "Order placed successfully!\n\n" +
            "Order ID: " +
            order.id
        );


        /*
           For now return to marketplace.

           Later we'll create a proper
           Order Confirmation page.
        */

        window.location.href =
            "order-success.html";

    }
);


/* ========================================
   INITIALIZE
======================================== */

displayOrder();