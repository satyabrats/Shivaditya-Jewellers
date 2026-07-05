/*==================================
        Products Module
==================================*/

const featuredProducts = document.getElementById("featured-products");
const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");


/*==================================
        Initialization
==================================*/

document.addEventListener("DOMContentLoaded", () => {

    renderFeaturedProducts();

    renderProducts(products);

    initCategoryFilter();

});


/*==================================
        Featured Products
==================================*/

function renderFeaturedProducts() {

    if (!featuredProducts) return;

    featuredProducts.innerHTML = products
        .slice(0, 4)
        .map(createProductCard)
        .join("");

}


/*==================================
        Products Grid
==================================*/

function renderProducts(productList = []) {

    if (!productsGrid) return;

    productsGrid.innerHTML = productList
        .map(createProductCard)
        .join("");

}


/*==================================
        Category Filter
==================================*/
function initCategoryFilter() {

    if (!filterButtons.length) return;

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            const category = button.dataset.category;

            if (category === "all") {

                renderProducts(products);

            } else {

                const filtered = products.filter(product =>

                    product.category.toLowerCase() === category.toLowerCase()

                );

                renderProducts(filtered);

            }

        });

    });

    /*==============================
            URL Category
    ==============================*/

    const urlCategory = new URLSearchParams(

        window.location.search

    ).get("category");

    if (urlCategory) {

        const btn = document.querySelector(

            `.filter-btn[data-category="${urlCategory}"]`

        );

        if (btn) {

            btn.click();

        }

    }

}