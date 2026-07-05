const products = [

{
    id:1,

    name:"22K Gold Ring",

    price:"₹45,000",

    image:"images/hero/products/gold ring.webp",

    category:"ring",
    
    featured:true,
    
    badge:"New",
    
    rating:5,

    purity:"22K BIS Hallmarked",

    weight:"8 Gram",

    availability:"In Stock",

    description:"Elegant 22K BIS Hallmarked gold ring crafted with premium finishing. Perfect for daily wear and special occasions."

},

{
    id:2,

    name:"Gold Necklace",

    price:"₹85,000",

    image:"images/hero/products/Gold necklace.jpg",

    category:"necklace",
    
    featured:true,
    
    badge:"New",
    
    rating:5,

    purity:"22K BIS Hallmarked",

    weight:"24 Gram",

    availability:"In Stock",

    description:"Premium handcrafted gold necklace designed with traditional elegance and modern craftsmanship."

},

{
    id:3,

    name:"Gold Bangles",

    price:"₹65,000",

    image:"images/hero/products/categories/bangles.webp",

    category:"bangle",
    
    featured:true,
    
    badge:"New",
    
    rating:5,

    purity:"22K BIS Hallmarked",

    weight:"18 Gram",

    availability:"In Stock",

    description:"Beautiful gold bangles with premium finish, ideal for weddings and festive occasions."

},

{
    id:4,

    name:"Gold Earrings",

    price:"₹35,000",

    image:"images/hero/products/ear ring.jpg",

    category:"earring",
    
    featured:true,
    
    badge:"New",
    
    rating:5,

    purity:"22K BIS Hallmarked",

    weight:"6 Gram",

    availability:"In Stock",

    description:"Stylish gold earrings with elegant craftsmanship for everyday and party wear."

},
/*product 5*/
{
    id:5,

    name:"Gold Earrings",

    price:"₹35,000",

    image:"images/hero/products/categories/ear ring 1.webp",

    category:"earring",
    
    featured:true,
    
    badge:"New",
    
    rating:5,

    purity:"22K BIS Hallmarked",

    weight:"6 Gram",

    availability:"In Stock",

    description:"Stylish gold earrings with elegant craftsmanship for everyday and party wear."

}

];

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

let product;

if (productImage) {

    const params = new URLSearchParams(window.location.search);

    const productId = Number(params.get("id"));

    product = products.find(item => item.id === productId);

    if (product) {

        productImage.src = product.image;
        productImage.alt = product.name;

        productName.textContent = product.name;
        productPrice.textContent = product.price;
        productDescription.textContent = product.description;
        productPurity.textContent = product.purity;
        productWeight.textContent = product.weight;
        productCategory.textContent = product.category;
        productAvailability.textContent = product.availability;

    }

}

/*==================================
      Related Products
==================================*/

if (relatedProducts && product) {

    const related = products.filter(item =>

        item.category === product.category &&
        item.id !== product.id

    );

    relatedProducts.innerHTML = "";

    related.forEach(item => {

        relatedProducts.innerHTML += `

        <div class="product-card">

            <img src="${item.image}" alt="${item.name}">

            <div class="product-content">

                <h3>${item.name}</h3>

                <p class="price">${item.price}</p>

                <a href="product-details.html?id=${item.id}" class="btn-view">

                    View Details

                </a>

            </div>

        </div>

        `;

    });

}