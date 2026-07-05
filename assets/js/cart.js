/*==================================
        Cart Elements
==================================*/

const cartItemsContainer = document.getElementById("cart-items");
const totalItemsElement = document.getElementById("total-items");
const grandTotalElement = document.getElementById("grand-total");
const whatsappButton = document.getElementById("whatsapp-order");


/*==================================
        Add To Cart
==================================*/

document.addEventListener("click", function (e) {

   const btn = e.target.closest(".btn-cart");

    if (!btn || !btn.dataset.id) return;
    const id = Number(btn.dataset.id);

    let cart = getCart();

    const existing = cart.find(item => item.id === id);
if (existing) {

    existing.quantity++;

    showToast("Cart quantity updated 🛒","success");

} else {

    cart.push({

        id:id,

        quantity:1

    });

    showToast("Added to Cart 🛒","success");

}
    AppStorage.saveCart(cart);

    updateCartCount();

    btn.classList.add("added");

    btn.innerHTML = `

        <i class="fa-solid fa-check"></i>

        Added

    `;

});


/*==================================
        Render Cart
==================================*/

if (cartItemsContainer) {

    renderCart();

}

function renderCart() {

    const cart = getCart();

    cartItemsContainer.innerHTML = "";

    let totalItems = 0;

    let grandTotal = 0;

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `

        <div class="empty-wishlist">

            <i class="fa-solid fa-cart-shopping"></i>

            <h3>Your Cart is Empty</h3>

            <p>

                Add some beautiful jewellery.

            </p>

            <a href="products.html"

               class="btn-view">

               Browse Collection

            </a>

        </div>

        `;

        totalItemsElement.textContent = "0";

        grandTotalElement.textContent = "₹0";

        return;

    }

    cart.forEach(item => {

        const product = products.find(

            p => p.id === item.id

        );

        if (!product) return;

        cartItemsContainer.innerHTML +=

            createCartItem(

                product,

                item.quantity

            );
            const price = getProductPrice(product);

        totalItems += item.quantity;

        grandTotal += price * item.quantity;

    });

    totalItemsElement.textContent = totalItems;

    grandTotalElement.textContent =

        "₹" + grandTotal.toLocaleString("en-IN");

}

updateCartCount();
/*==================================
        Cart Actions
==================================*/

document.addEventListener("click", function (e) {

    const increaseBtn = e.target.closest(".increase");
    const decreaseBtn = e.target.closest(".decrease");
    const removeBtn = e.target.closest(".remove-cart");

    // Agar koi cart action nahi hua
    if (!increaseBtn && !decreaseBtn && !removeBtn) return;

    let cart = getCart();

    /*==============================
            Increase Quantity
    ==============================*/

    if (increaseBtn) {

        const id = Number(increaseBtn.dataset.id);

        const item = cart.find(item => item.id === id);

       if(item){

    item.quantity++;

    showToast("Quantity Increased ➕","success");

}
    }

    /*==============================
            Decrease Quantity
    ==============================*/

    if (decreaseBtn) {

        const id = Number(decreaseBtn.dataset.id);

        const item = cart.find(item => item.id === id);
        if(item.quantity>1){

    item.quantity--;

    showToast("Quantity Decreased ➖","success");

}else{

    cart=cart.filter(item=>item.id!==id);

    showToast("Removed from Cart 🗑️","error");

}

    }

    /*==============================
            Remove Product
    ==============================*/
if(removeBtn){

    const id=Number(removeBtn.dataset.id);

    cart=cart.filter(item=>item.id!==id);

    showToast("Removed from Cart 🗑️","error");

}

    /*==============================
            Save & Refresh
    ==============================*/

   AppStorage.saveCart(cart);

    updateCartCount();

    renderCart();

});

/*==================================
        Customer Modal
==================================*/

const customerModal = document.getElementById("customer-modal");

const customerName = document.getElementById("customer-name");

const customerPhone = document.getElementById("customer-phone");

const customerAddress = document.getElementById("customer-address");

const continueOrder = document.getElementById("continue-order");

const cancelModal = document.getElementById("cancel-modal");


/*==================================
        Open Modal
==================================*/

if (whatsappButton) {

    whatsappButton.addEventListener("click", () => {

        const customer = AppStorage.get("customer", {});

        customerName.value = customer.name || "";

        customerPhone.value = customer.phone || "";

        customerAddress.value = customer.address || "";

        customerModal.classList.add("active");

    });

}


/*==================================
        Close Modal
==================================*/

if (cancelModal) {

    cancelModal.addEventListener("click", () => {

        customerModal.classList.remove("active");

    });

}


/*==================================
        Continue To WhatsApp
==================================*/

if (continueOrder) {

    continueOrder.addEventListener("click", () => {

        const name = customerName.value.trim();

        const phone = customerPhone.value.trim();

        const address = customerAddress.value.trim();

        // Validation

        if (name.length < 3) {

            showToast("Please enter your full name.","error");

            return;

        }

        if (!/^[6-9]\d{9}$/.test(phone)) {

            showToast("Enter a valid mobile number.","error");

            return;

        }

        // Save Customer

       AppStorage.set("customer", {name,phone,address});

        const cart = getCart();

        let message =
`Hello Shivaditya Jewellers,

Customer Details

Name : ${name}

Phone : ${phone}

Address : ${address}

--------------------------------
`;

        let totalItems = 0;

        let grandTotal = 0;

        cart.forEach((item, index) => {

            const product = products.find(

                p => p.id === item.id

            );

            if (!product) return;

            const price = getProductPrice(product);

            const subtotal = price * item.quantity;

            totalItems += item.quantity;

            grandTotal += subtotal;

            message += `

${index + 1}. ${product.name}

Quantity : ${item.quantity}

Subtotal : ₹${subtotal.toLocaleString("en-IN")}

--------------------------------`;

        });

        message += `

Total Items : ${totalItems}

Grand Total : ₹${grandTotal.toLocaleString("en-IN")}

Thank You.
`;
showToast("Redirecting to WhatsApp 💬","success");

        window.open(

            `https://wa.me/919795036150?text=${encodeURIComponent(message)}`,

            "_blank"

        );

        customerModal.classList.remove("active");

    });

}
/*==================================
        Close On Outside Click
==================================*/

window.addEventListener("click", function (e) {

    if (e.target === customerModal) {

        customerModal.classList.remove("active");

    }

});
/*==================================
        Close On Escape
==================================*/

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        customerModal.classList.remove("active");

    }

});