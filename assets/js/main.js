/*==================================
        Navbar Scroll
==================================*/

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/*==================================
        Hero Swiper
==================================*/
let heroSwiper = null;

if (typeof Swiper !== "undefined" && document.querySelector(".heroSwiper")) {

    heroSwiper = new Swiper(".heroSwiper", {

    loop: true,

    speed: 1000,

    effect: "fade",

    fadeEffect: {
        crossFade: true,
    },

    autoplay: {

        delay: 4500,

        disableOnInteraction: false,

    },

    pagination: {

        el: ".swiper-pagination",

        clickable: true,

    },

    navigation: {

        nextEl: ".swiper-button-next",

        prevEl: ".swiper-button-prev",

    },

    keyboard: {

        enabled: true,

    },

    grabCursor: true,

});
}


/*==================================
      Hero Content Animation
==================================*/

function heroAnimation() {

    const slides = document.querySelectorAll(".swiper-slide");

    slides.forEach(slide => {

        const heading = slide.querySelector("h1");
        const para = slide.querySelector("p");
        const button = slide.querySelector(".btn-gold");

        if (heading) {

            heading.style.opacity = "0";
            heading.style.transform = "translateY(40px)";

        }

        if (para) {

            para.style.opacity = "0";
            para.style.transform = "translateY(40px)";

        }

        if (button) {

            button.style.opacity = "0";
            button.style.transform = "translateY(40px)";

        }

    });

    const active = document.querySelector(".swiper-slide-active");

    if (!active) return;

    const heading = active.querySelector("h1");
    const para = active.querySelector("p");
    const button = active.querySelector(".btn-gold");

    if (heading) {

        setTimeout(() => {

            heading.style.transition = ".7s ease";
            heading.style.opacity = "1";
            heading.style.transform = "translateY(0)";

        }, 200);

    }

    if (para) {

        setTimeout(() => {

            para.style.transition = ".7s ease";
            para.style.opacity = "1";
            para.style.transform = "translateY(0)";

        }, 500);

    }

    if (button) {

        setTimeout(() => {

            button.style.transition = ".7s ease";
            button.style.opacity = "1";
            button.style.transform = "translateY(0)";

        }, 800);

    }

}
if (heroSwiper) {

    heroAnimation();

    heroSwiper.on("slideChangeTransitionStart", heroAnimation);

}
/*==================================
        Search Popup
==================================*/

const searchPopup = document.querySelector(".search-popup");
const searchBtn = document.querySelector(".search-toggle");
const closeSearch = document.querySelector(".close-search");

if(searchPopup && searchBtn && closeSearch){

    searchBtn.addEventListener("click",()=>{

        searchPopup.classList.add("active");

    });

    closeSearch.addEventListener("click",()=>{

        searchPopup.classList.remove("active");

    });

}
/*==================================
        Live Search
==================================*/

const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

if (searchInput && searchResults) {

    searchInput.addEventListener("input", function () {

        const keyword = this.value.trim().toLowerCase();

        searchResults.innerHTML = "";

        if (keyword === "") return;

        const filtered = products.filter(product =>

            product.name.toLowerCase().includes(keyword) ||

            product.category.toLowerCase().includes(keyword)

        );

        if (filtered.length === 0) {

            searchResults.innerHTML = `

                <div class="no-result">

                    No jewellery found.

                </div>

            `;

            return;

        }

        filtered.forEach(product => {

            searchResults.innerHTML += `

                <a href="product-details.html?id=${product.id}"

                    class="search-item">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="search-info">

                        <h4>${product.name}</h4>

                        <p>${product.price}</p>

                    </div>

                </a>

            `;

        });

    });

}
document.addEventListener("click", function (e) {

    if (e.target.classList.contains("search-item") ||
        e.target.closest(".search-item")) {

        document.querySelector(".search-popup")
            ?.classList.remove("active");

    }

});
/*==================================
        Active Navigation
==================================*/

document.addEventListener("DOMContentLoaded", () => {

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === currentPage) {

            link.classList.add("active");

        }

    });

});
/*==================================
        Back To Top
==================================*/

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "show",
            window.scrollY > 300
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}
/*==================================
        Mobile Navbar
==================================*/

document.addEventListener("DOMContentLoaded",()=>{

const navbar=document.getElementById("navbar");

if(!navbar) return;

const bsCollapse=new bootstrap.Collapse(navbar,{
toggle:false
});

document.querySelectorAll("#navbar .nav-link").forEach(link=>{

link.addEventListener("click",()=>{

if(window.innerWidth<992){

bsCollapse.hide();

}

});

});

});
/*==================================
    Close Mobile Menu On Outside Click
==================================*/

document.addEventListener("click", function (e) {

    const navbar = document.getElementById("navbar");
    const toggler = document.querySelector(".navbar-toggler");

    if (!navbar || !toggler) return;

    // Sirf mobile par
    if (window.innerWidth >= 992) return;

    // Agar menu open hai
    if (navbar.classList.contains("show")) {

        // Navbar aur button ke bahar click hua
        if (
            !navbar.contains(e.target) &&
            !toggler.contains(e.target)
        ) {

            bootstrap.Collapse
                .getOrCreateInstance(navbar)
                .hide();
        }
    }

});