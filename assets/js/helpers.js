/**
 * Shivaditya Jewellers - Global Helpers
 *
 * Production-ready helper layer for the current HTML/CSS/Vanilla JavaScript
 * website. This file intentionally avoids ES Modules so existing pages that
 * load helpers.js through a normal script tag remain fully compatible.
 */

/*=========================================
    CONSTANTS
=========================================*/

const APP_DEFAULT_LOCALE = "en-IN";
const APP_DEFAULT_TIMEZONE = "Asia/Kolkata";
const APP_DEFAULT_CURRENCY = "INR";
const APP_DEFAULT_CURRENCY_SYMBOL = "₹";
const DEFAULT_DEBOUNCE_DELAY_MS = 300;
const DEFAULT_THROTTLE_DELAY_MS = 300;
const DEFAULT_LOADER_TEXT = "Loading...";
const WISHLIST_STORAGE_KEY = "wishlist";
const CART_STORAGE_KEY = "cart";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIA_MOBILE_PATTERN = /^[6-9]\d{9}$/;
const PIN_CODE_PATTERN = /^\d{6}$/;

/*=========================================
    VARIABLES
=========================================*/

let activeLoaderElement = null;

/*=========================================
    INITIALIZATION
=========================================*/

/**
 * Helpers are initialized as global objects and functions.
 * This keeps existing pages compatible while allowing future modules to reuse
 * a cleaner utility layer.
 */

/*=========================================
    RENDER FUNCTIONS
=========================================*/

/**
 * Creates a reusable loader element for page and section loading states.
 *
 * @param {string} message - Loader message.
 * @returns {HTMLElement} Loader element.
 */
function createLoaderElement(message = DEFAULT_LOADER_TEXT) {
    const loaderElement = document.createElement("div");

    loaderElement.className = "app-loader";
    loaderElement.setAttribute("role", "status");
    loaderElement.setAttribute("aria-live", "polite");
    loaderElement.innerHTML = `
        <div class="app-loader__spinner" aria-hidden="true"></div>
        <span class="app-loader__text">${DOM.escapeHtml(message)}</span>
    `;

    return loaderElement;
}

/*=========================================
    UTILITIES
=========================================*/

/**
 * DOM helper methods for safe and reusable document operations.
 */
const DOM = Object.freeze({
    /**
     * Selects the first matching element.
     *
     * @param {string} selector - CSS selector.
     * @param {ParentNode} parent - Query parent.
     * @returns {Element|null} Selected element.
     */
    select(selector, parent = document) {
        return parent.querySelector(selector);
    },

    /**
     * Selects all matching elements as a real array.
     *
     * @param {string} selector - CSS selector.
     * @param {ParentNode} parent - Query parent.
     * @returns {Element[]} Selected elements.
     */
    selectAll(selector, parent = document) {
        return Array.from(parent.querySelectorAll(selector));
    },

    /**
     * Creates an element with attributes and optional text.
     *
     * @param {string} tagName - HTML tag name.
     * @param {Object} attributes - Element attributes.
     * @param {string} textContent - Optional text content.
     * @returns {HTMLElement} Created element.
     */
    createElement(tagName, attributes = {}, textContent = "") {
        const element = document.createElement(tagName);

        Object.keys(attributes).forEach((key) => {
            const value = attributes[key];

            if (value === null || value === undefined) {
                return;
            }

            if (key === "className") {
                element.className = value;
                return;
            }

            if (key === "dataset") {
                Object.keys(value).forEach((dataKey) => {
                    element.dataset[dataKey] = value[dataKey];
                });
                return;
            }

            element.setAttribute(key, value);
        });

        if (textContent) {
            element.textContent = textContent;
        }

        return element;
    },

    /**
     * Safely updates text content when an element exists.
     *
     * @param {Element} element - Target element.
     * @param {string|number} text - Text value.
     */
    setText(element, text = "") {
        if (!element) {
            return;
        }

        element.textContent = text;
    },

    /**
     * Updates HTML when an element exists.
     * Use only with trusted HTML templates.
     *
     * @param {Element} element - Target element.
     * @param {string} html - Trusted HTML.
     */
    setHtml(element, html = "") {
        if (!element) {
            return;
        }

        element.innerHTML = html;
    },

    /**
     * Toggles a class safely when an element exists.
     *
     * @param {Element} element - Target element.
     * @param {string} className - Class name.
     * @param {boolean} force - Optional force value.
     */
    toggleClass(element, className, force) {
        if (!element) {
            return;
        }

        element.classList.toggle(className, force);
    },

    /**
     * Escapes text before interpolating into HTML templates.
     *
     * @param {string|number} value - Raw value.
     * @returns {string} HTML-safe string.
     */
    escapeHtml(value = "") {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    },
});

/**
 * Formatter helpers for common display transformations.
 */
const Formatter = Object.freeze({
    /**
     * Converts text to title case.
     *
     * @param {string} value - Raw text.
     * @returns {string} Title-case text.
     */
    toTitleCase(value = "") {
        return String(value)
            .toLowerCase()
            .replace(/\b\w/g, (character) => character.toUpperCase());
    },

    /**
     * Converts text to a URL-safe slug.
     *
     * @param {string} value - Raw text.
     * @returns {string} Slug value.
     */
    toSlug(value = "") {
        return String(value)
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    },

    /**
     * Formats a number using Indian locale separators.
     *
     * @param {number|string} value - Numeric value.
     * @param {number} minimumFractionDigits - Minimum decimal places.
     * @param {number} maximumFractionDigits - Maximum decimal places.
     * @returns {string} Formatted number.
     */
    number(value, minimumFractionDigits = 0, maximumFractionDigits = 2) {
        const numericValue = Number(value);

        if (!Number.isFinite(numericValue)) {
            return "0";
        }

        return new Intl.NumberFormat(APP_DEFAULT_LOCALE, {
            minimumFractionDigits,
            maximumFractionDigits,
        }).format(numericValue);
    },

    /**
     * Shortens long text for compact UI areas.
     *
     * @param {string} value - Raw text.
     * @param {number} maxLength - Maximum length.
     * @returns {string} Truncated text.
     */
    truncate(value = "", maxLength = 80) {
        const text = String(value).trim();

        if (text.length <= maxLength) {
            return text;
        }

        return `${text.slice(0, Math.max(0, maxLength - 3))}...`;
    },
});

/**
 * Validation helpers for forms and future checkout/user modules.
 */
const Validation = Object.freeze({
    /**
     * Checks that a value is not empty.
     *
     * @param {*} value - Value to validate.
     * @returns {boolean} Validation result.
     */
    isRequired(value) {
        return value !== null && value !== undefined && String(value).trim() !== "";
    },

    /**
     * Validates email format.
     *
     * @param {string} email - Email address.
     * @returns {boolean} Validation result.
     */
    isEmail(email = "") {
        return EMAIL_PATTERN.test(String(email).trim());
    },

    /**
     * Validates a 10-digit Indian mobile number.
     *
     * @param {string} mobileNumber - Mobile number.
     * @returns {boolean} Validation result.
     */
    isIndianMobile(mobileNumber = "") {
        const normalizedNumber = String(mobileNumber).replace(/\D/g, "").slice(-10);

        return INDIA_MOBILE_PATTERN.test(normalizedNumber);
    },

    /**
     * Validates a 6-digit Indian PIN code.
     *
     * @param {string} pinCode - PIN code.
     * @returns {boolean} Validation result.
     */
    isPinCode(pinCode = "") {
        return PIN_CODE_PATTERN.test(String(pinCode).trim());
    },

    /**
     * Validates positive numeric values.
     *
     * @param {number|string} value - Numeric value.
     * @returns {boolean} Validation result.
     */
    isPositiveNumber(value) {
        const numericValue = Number(value);

        return Number.isFinite(numericValue) && numericValue > 0;
    },
});

/**
 * Date helpers for consistent display and future API payloads.
 */
const DateHelper = Object.freeze({
    /**
     * Formats a date in the configured Indian locale.
     *
     * @param {Date|string|number} value - Date value.
     * @param {Intl.DateTimeFormatOptions} options - Formatting options.
     * @returns {string} Formatted date.
     */
    format(value = new Date(), options = {}) {
        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return new Intl.DateTimeFormat(APP_DEFAULT_LOCALE, {
            timeZone: APP_DEFAULT_TIMEZONE,
            ...options,
        }).format(date);
    },

    /**
     * Converts a date to YYYY-MM-DD format.
     *
     * @param {Date|string|number} value - Date value.
     * @returns {string} ISO date.
     */
    toIsoDate(value = new Date()) {
        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return date.toISOString().split("T")[0];
    },

    /**
     * Checks whether a date is today in browser local time.
     *
     * @param {Date|string|number} value - Date value.
     * @returns {boolean} True when date is today.
     */
    isToday(value) {
        const date = new Date(value);
        const today = new Date();

        if (Number.isNaN(date.getTime())) {
            return false;
        }

        return date.toDateString() === today.toDateString();
    },
});

/**
 * Currency helpers for jewellery prices and order totals.
 */
const CurrencyHelper = Object.freeze({
    /**
     * Formats an amount as Indian Rupees.
     *
     * @param {number|string} amount - Amount value.
     * @returns {string} Formatted currency.
     */
    format(amount = 0) {
        const numericAmount = Number(amount);

        if (!Number.isFinite(numericAmount)) {
            return `${APP_DEFAULT_CURRENCY_SYMBOL}0`;
        }

        return new Intl.NumberFormat(APP_DEFAULT_LOCALE, {
            style: "currency",
            currency: APP_DEFAULT_CURRENCY,
            maximumFractionDigits: 0,
        }).format(numericAmount);
    },

    /**
     * Parses a formatted price into a number.
     *
     * @param {string|number} value - Price value.
     * @returns {number} Numeric amount.
     */
    parse(value = "") {
        const numericValue = Number(String(value).replace(/[^\d.-]/g, ""));

        return Number.isFinite(numericValue) ? numericValue : 0;
    },
});

/**
 * Loader helper for page and section loading states.
 */
const Loader = Object.freeze({
    /**
     * Shows a loader in the given target.
     *
     * @param {Element} targetElement - Loader target.
     * @param {string} message - Loader message.
     * @returns {HTMLElement|null} Loader element.
     */
    show(targetElement = document.body, message = DEFAULT_LOADER_TEXT) {
        if (!targetElement) {
            return null;
        }

        this.hide();
        activeLoaderElement = createLoaderElement(message);
        targetElement.appendChild(activeLoaderElement);

        return activeLoaderElement;
    },

    /**
     * Hides the active loader.
     */
    hide() {
        if (!activeLoaderElement) {
            return;
        }

        activeLoaderElement.remove();
        activeLoaderElement = null;
    },
});

/**
 * General-purpose helpers used across current and future modules.
 */
const Utils = Object.freeze({
    /**
     * Safely parses JSON with a fallback value.
     *
     * @param {string} value - JSON string.
     * @param {*} fallback - Fallback value.
     * @returns {*} Parsed value or fallback.
     */
    parseJson(value, fallback = null) {
        try {
            return JSON.parse(value);
        } catch (error) {
            return fallback;
        }
    },

    /**
     * Generates a UUID for client-side temporary IDs.
     *
     * @returns {string} UUID value.
     */
    uuid() {
        if (window.crypto && typeof window.crypto.randomUUID === "function") {
            return window.crypto.randomUUID();
        }

        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
            const randomValue = Math.floor(Math.random() * 16);
            const uuidValue = character === "x" ? randomValue : (randomValue & 0x3) | 0x8;

            return uuidValue.toString(16);
        });
    },

    /**
     * Creates a debounced function.
     *
     * @param {Function} callback - Function to debounce.
     * @param {number} delayMs - Delay in milliseconds.
     * @returns {Function} Debounced function.
     */
    debounce(callback, delayMs = DEFAULT_DEBOUNCE_DELAY_MS) {
        let timeoutId;

        return function debouncedFunction(...args) {
            window.clearTimeout(timeoutId);
            timeoutId = window.setTimeout(() => callback.apply(this, args), delayMs);
        };
    },

    /**
     * Creates a throttled function.
     *
     * @param {Function} callback - Function to throttle.
     * @param {number} delayMs - Delay in milliseconds.
     * @returns {Function} Throttled function.
     */
    throttle(callback, delayMs = DEFAULT_THROTTLE_DELAY_MS) {
        let isWaiting = false;
        let queuedArgs = null;
        let queuedContext = null;

        function execute(context, args) {
            callback.apply(context, args);
            isWaiting = true;

            window.setTimeout(() => {
                isWaiting = false;

                if (queuedArgs) {
                    const nextArgs = queuedArgs;
                    const nextContext = queuedContext;

                    queuedArgs = null;
                    queuedContext = null;
                    execute(nextContext, nextArgs);
                }
            }, delayMs);
        }

        return function throttledFunction(...args) {
            if (isWaiting) {
                queuedArgs = args;
                queuedContext = this;
                return;
            }

            execute(this, args);
        };
    },

    /**
     * Copies text to clipboard with a fallback for older browsers.
     *
     * @param {string} text - Text to copy.
     * @returns {Promise<boolean>} Copy result.
     */
    async copyText(text = "") {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            await navigator.clipboard.writeText(String(text));
            return true;
        }

        const textArea = DOM.createElement("textarea", {
            "aria-label": "Copy text",
            readonly: "readonly",
        });

        textArea.value = String(text);
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();

        const isCopied = document.execCommand("copy");
        textArea.remove();

        return isCopied;
    },

    /**
     * Opens the browser print dialog.
     */
    printPage() {
        window.print();
    },

    /**
     * Downloads text or Blob content as a file.
     *
     * @param {string|Blob} content - Download content.
     * @param {string} fileName - File name.
     * @param {string} mimeType - MIME type.
     */
    downloadFile(content, fileName = "download.txt", mimeType = "text/plain") {
        const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
        const objectUrl = URL.createObjectURL(blob);
        const anchorElement = DOM.createElement("a", {
            href: objectUrl,
            download: fileName,
        });

        document.body.appendChild(anchorElement);
        anchorElement.click();
        anchorElement.remove();
        URL.revokeObjectURL(objectUrl);
    },

    /**
     * Checks if a value is a plain object.
     *
     * @param {*} value - Value to check.
     * @returns {boolean} Check result.
     */
    isPlainObject(value) {
        return Object.prototype.toString.call(value) === "[object Object]";
    },
});

/**
 * Backward-friendly utility aliases for direct global usage.
 */
function copyText(text = "") {
    return Utils.copyText(text);
}

function printPage() {
    Utils.printPage();
}

function downloadFile(content, fileName = "download.txt", mimeType = "text/plain") {
    Utils.downloadFile(content, fileName, mimeType);
}

function generateUUID() {
    return Utils.uuid();
}

function debounce(callback, delayMs = DEFAULT_DEBOUNCE_DELAY_MS) {
    return Utils.debounce(callback, delayMs);
}

function throttle(callback, delayMs = DEFAULT_THROTTLE_DELAY_MS) {
    return Utils.throttle(callback, delayMs);
}

/*=========================================
    EXISTING BUSINESS HELPERS
=========================================*/

/**
 * Creates star rating HTML for product cards.
 *
 * @param {number} rating - Product rating from 1 to 5.
 * @returns {string} Star rating HTML.
 */
function createStars(rating = 5) {
    let stars = "";
    const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));

    for (let i = 1; i <= 5; i++) {
        stars += i <= safeRating
            ? '<i class="fa-solid fa-star"></i>'
            : '<i class="fa-regular fa-star"></i>';
    }

    return stars;
}

/**
 * Returns wishlist IDs from localStorage.
 *
 * @returns {Array} Wishlist product IDs.
 */
function getWishlist() {
    const wishlist = Utils.parseJson(localStorage.getItem(WISHLIST_STORAGE_KEY), []);

    return Array.isArray(wishlist) ? wishlist : [];
}

/**
 * Checks whether a product exists in wishlist.
 *
 * @param {number|string} id - Product ID.
 * @returns {boolean} Wishlist state.
 */
function isWishlisted(id) {
    return getWishlist().includes(id);
}

/**
 * Updates wishlist count across all matching UI counters.
 */
function updateWishlistCount() {
    const wishlist = getWishlist();

    DOM.selectAll(".wishlist-count").forEach((item) => {
        item.textContent = wishlist.length;
    });
}

/**
 * Returns cart items from localStorage.
 *
 * @returns {Array} Cart items.
 */
function getCart() {
    const cart = Utils.parseJson(localStorage.getItem(CART_STORAGE_KEY), []);

    return Array.isArray(cart) ? cart : [];
}

/**
 * Checks whether a product exists in cart.
 *
 * @param {number|string} id - Product ID.
 * @returns {boolean} Cart state.
 */
function isInCart(id) {
    return getCart().some((item) => item.id === id);
}

/**
 * Updates cart count across all matching UI counters.
 */
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0);

    DOM.selectAll(".cart-count").forEach((item) => {
        item.textContent = totalItems;
    });
}

/**
 * Creates product card HTML.
 *
 * @param {Object} product - Product information.
 * @returns {string} Product card HTML.
 */
function createProductCard(product) {
    const productId = product.id;
    const isProductWishlisted = isWishlisted(productId);
    const isProductInCart = isInCart(productId);
    const productName = DOM.escapeHtml(product.name || "");
    const productBadge = DOM.escapeHtml(product.badge || "");
    const productImage = DOM.escapeHtml(product.image || "");
    const productPrice = DOM.escapeHtml(product.price || "");

    return `

    <div class="product-card">

        ${product.badge ? `
        <span class="product-badge">
            ${productBadge}
        </span>
        ` : ""}

        <button class="wishlist-btn ${isProductWishlisted ? "active" : ""}"
                data-id="${DOM.escapeHtml(productId)}">

            <i class="${isProductWishlisted
                ? "fa-solid"
                : "fa-regular"} fa-heart"></i>

        </button>

        <img src="${productImage}"
             alt="${productName}">

        <div class="product-content">

            <h3>${productName}</h3>

            <div class="product-rating">

                ${createStars(product.rating || 5)}

            </div>

            <p class="price">

                ${productPrice}

            </p>

            <div class="product-buttons">

                <a href="product-details.html?id=${encodeURIComponent(productId)}"
                   class="btn-view">

                    View Details

                </a>

                <button class="btn-cart ${isProductInCart ? "added" : ""}"
                        data-id="${DOM.escapeHtml(productId)}">

                    <i class="fa-solid fa-cart-shopping"></i>

                    ${isProductInCart
                        ? "Added"
                        : "Add to Cart"}

                </button>

            </div>

        </div>

    </div>

    `;
}

/**
 * Creates cart item HTML with subtotal.
 *
 * @param {Object} product - Product information.
 * @param {number} quantity - Cart quantity.
 * @returns {string} Cart item HTML.
 */
function createCartItem(product, quantity) {
    const safeQuantity = Number(quantity) || 0;
    const price = CurrencyHelper.parse(product.price);
    const subtotal = price * safeQuantity;
    const productId = product.id;
    const productName = DOM.escapeHtml(product.name || "");
    const productImage = DOM.escapeHtml(product.image || "");
    const productPurity = DOM.escapeHtml(product.purity || "");
    const productPrice = DOM.escapeHtml(product.price || "");

    return `

    <div class="cart-item">

        <div class="cart-image">

            <img src="${productImage}"
                 alt="${productName}">

        </div>

        <div class="cart-content">

            <h3>${productName}</h3>

            <p>

                ${productPurity}

            </p>

            <h4>

                ${productPrice}

            </h4>

            <div class="cart-actions">

                <button class="qty-btn decrease"
                        data-id="${DOM.escapeHtml(productId)}">

                    -

                </button>

                <span class="qty">

                    ${safeQuantity}

                </span>

                <button class="qty-btn increase"
                        data-id="${DOM.escapeHtml(productId)}">

                    +

                </button>

            </div>

            <p class="subtotal">

                Subtotal :

                ${CurrencyHelper.format(subtotal)}

            </p>

            <button class="remove-cart"
                    data-id="${DOM.escapeHtml(productId)}">

                <i class="fa-solid fa-trash"></i>

                Remove

            </button>

        </div>

    </div>

    `;
}

/*=========================================
    EVENTS
=========================================*/

/**
 * Expose helper objects explicitly for older browser script usage.
 * Existing function declarations above remain globally callable as before.
 */
window.DOM = DOM;
window.Formatter = Formatter;
window.Validation = Validation;
window.DateHelper = DateHelper;
window.CurrencyHelper = CurrencyHelper;
window.Loader = Loader;
window.Utils = Utils;
/*==================================
    Product Price Helper
==================================*/

function getProductPrice(product) {

    if (!product || !product.price) {
        return 0;
    }

    return Number(
        String(product.price).replace(/[^\d]/g, "")
    );

}
/*==================================
        Toast Notification
==================================*/

function showToast(message,type="default"){

    const container=document.getElementById("toast-container");

    if(!container)return;

    const toast=document.createElement("div");

    toast.className=`toast ${type}`;

    let icon="fa-circle-info";

    if(type==="success") icon="fa-circle-check";

    if(type==="error") icon="fa-circle-xmark";

    toast.innerHTML=`

        <i class="fa-solid ${icon}"></i>

        <span>${message}</span>

    `;

    container.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },50);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },400);

    },2500);

}