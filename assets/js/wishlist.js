/*==================================
        Wishlist Module
==================================*/

let wishlist = AppStorage.getWishlist();

const wishlistContainer = document.getElementById("wishlist-products");


/*==================================
        Init
==================================*/

document.addEventListener("DOMContentLoaded", () => {

    updateWishlistCount();

    if (wishlistContainer) {

        renderWishlist();

    }

});


/*==================================
        Wishlist Toggle
==================================*/

document.addEventListener("click", (e) => {

    const button = e.target.closest(".wishlist-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

  if (wishlist.includes(id)) {

    wishlist = wishlist.filter(item => item !== id);

    showToast("Removed from Wishlist 💔","error");

} else {

    wishlist.push(id);

    showToast("Added to Wishlist ❤️","success");

}

    AppStorage.saveWishlist(wishlist);

    updateWishlistCount();

    // Wishlist page refresh
    if (wishlistContainer) {

        renderWishlist();

    }

    // Product buttons update
    document
        .querySelectorAll(`.wishlist-btn[data-id="${id}"]`)
        .forEach(btn => {

            btn.classList.toggle("active");

            const icon = btn.querySelector("i");

            if (icon) {

                icon.className = wishlist.includes(id)

                    ? "fa-solid fa-heart"

                    : "fa-regular fa-heart";

            }

        });

});


/*==================================
        Render Wishlist
==================================*/

function renderWishlist() {

    const wishlistIds = AppStorage.getWishlist();

    wishlistContainer.innerHTML = "";

    if (!wishlistIds.length) {

        wishlistContainer.innerHTML = `

            <div class="empty-wishlist">

                <i class="fa-regular fa-heart"></i>

                <h3>Your Wishlist is Empty</h3>

                <p>

                    Save your favourite jewellery here.

                </p>

                <a href="products.html"
                   class="btn-view">

                    Browse Collection

                </a>

            </div>

        `;

        return;

    }

    const wishlistProducts = products.filter(product =>

        wishlistIds.includes(product.id)

    );

    wishlistContainer.innerHTML = wishlistProducts
        .map(createProductCard)
        .join("");

}