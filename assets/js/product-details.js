/*==================================
        Product Details Page
==================================*/

const productImage = document.getElementById("product-image");
const productName = document.getElementById("product-name");
const productPrice = document.getElementById("product-price");
const productDescription = document.getElementById("product-description");
const productPurity = document.getElementById("product-purity");
const productWeight = document.getElementById("product-weight");
const productCategory = document.getElementById("product-category");
const productAvailability = document.getElementById("product-availability");

const relatedProducts = document.getElementById("related-products");

let currentProduct = null;


/*==================================
        Init
==================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadProduct();

});


/*==================================
        Load Product
==================================*/

function loadProduct() {

    if (!productImage) return;

    const params = new URLSearchParams(window.location.search);

    const productId = Number(params.get("id"));

    currentProduct = products.find(item => item.id === productId);

    if (!currentProduct) return;

    productImage.src = currentProduct.image;
    productImage.alt = currentProduct.name;

    productName.textContent = currentProduct.name;
    productPrice.textContent = currentProduct.price;
    productDescription.textContent = currentProduct.description;
    productPurity.textContent = currentProduct.purity;
    productWeight.textContent = currentProduct.weight;
    productCategory.textContent = currentProduct.category;
    productAvailability.textContent = currentProduct.availability;

    renderRelatedProducts();

}


/*==================================
        Related Products
==================================*/

function renderRelatedProducts() {

    if (!relatedProducts || !currentProduct) return;

    const related = products.filter(item =>

        item.category === currentProduct.category &&
        item.id !== currentProduct.id

    );

    relatedProducts.innerHTML = "";

    related.forEach(item => {

        relatedProducts.innerHTML += createProductCard(item);

    });

}