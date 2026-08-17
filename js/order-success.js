/* ========================================
   AGRICONNECT ORDER SUCCESS
======================================== */


/* ========================================
   GET SAVED ORDER
======================================== */

const savedOrder =
    localStorage.getItem(
        "agriConnectLastOrder"
    );


/* ========================================
   GET HTML ELEMENTS
======================================== */

const orderId =
    document.getElementById("orderId");

const successProducts =
    document.getElementById(
        "successProducts"
    );

const successSubtotal =
    document.getElementById(
        "successSubtotal"
    );

const successDelivery =
    document.getElementById(
        "successDelivery"
    );

const successTotal =
    document.getElementById(
        "successTotal"
    );

const customerName =
    document.getElementById(
        "customerName"
    );

const customerPhone =
    document.getElementById(
        "customerPhone"
    );

const customerLocation =
    document.getElementById(
        "customerLocation"
    );

const customerAddress =
    document.getElementById(
        "customerAddress"
    );

const printOrder =
    document.getElementById(
        "printOrder"
    );


/* ========================================
   CHECK ORDER
======================================== */

if (!savedOrder) {

    successProducts.innerHTML = `
        <p>
            No recent order was found.
        </p>
    `;

} else {

    const order =
        JSON.parse(savedOrder);


    /* ========================================
       ORDER ID
    ======================================== */

    orderId.textContent =
        order.id;


    /* ========================================
       CUSTOMER INFORMATION
    ======================================== */

    customerName.textContent =
        order.customer.fullName;

    customerPhone.textContent =
        order.customer.phone;

    customerLocation.textContent =
        order.customer.region +
        ", " +
        order.customer.district;

    customerAddress.textContent =
        order.customer.address;


    /* ========================================
       DISPLAY PRODUCTS
    ======================================== */

    let subtotal = 0;


    order.products.forEach(
        function (item) {

            const itemTotal =
                item.price *
                item.quantity;


            subtotal += itemTotal;


            const productElement =
                document.createElement(
                    "div"
                );


            productElement.className =
                "success-product";


            productElement.innerHTML = `

                <div class="success-product-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                </div>


                <div class="success-product-info">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        ${item.quantity} kg ×
                        TSh ${item.price.toLocaleString()}
                    </p>

                </div>


                <strong class="success-product-price">

                    TSh ${itemTotal.toLocaleString()}

                </strong>

            `;


            successProducts.appendChild(
                productElement
            );

        }
    );


    /* ========================================
       DELIVERY
    ======================================== */

    const delivery = 2000;


    /* ========================================
       TOTAL
    ======================================== */

    const total =
        subtotal + delivery;


    successSubtotal.textContent =
        "TSh " +
        subtotal.toLocaleString();


    successDelivery.textContent =
        "TSh " +
        delivery.toLocaleString();


    successTotal.textContent =
        "TSh " +
        total.toLocaleString();

}


/* ========================================
   PRINT ORDER
======================================== */

printOrder.addEventListener(
    "click",
    function () {

        window.print();

    }
);