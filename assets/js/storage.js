/**
 * =========================================
 * Shivaditya Jewellers - Storage Manager
 * =========================================
 */

const STORAGE_KEYS = Object.freeze({
    USER: "shivaditya_user",
    AUTH_TOKEN: "shivaditya_auth_token",
    WISHLIST: "wishlist",
    CART: "cart",
    RECENTLY_VIEWED: "shivaditya_recently_viewed"
});

const AppStorage = {

    get(key, fallback = null) {
        try {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : fallback;
        } catch (error) {
            console.error(error);
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(error);
            return false;
        }
    },

    remove(key) {
        localStorage.removeItem(key);
    },

    exists(key) {
        return localStorage.getItem(key) !== null;
    },

    clearAll() {
        localStorage.clear();
    },

    clearAppData() {
        this.remove(STORAGE_KEYS.USER);
        this.remove(STORAGE_KEYS.AUTH_TOKEN);
        this.remove(STORAGE_KEYS.WISHLIST);
        this.remove(STORAGE_KEYS.CART);
        this.remove(STORAGE_KEYS.RECENTLY_VIEWED);
    },

    /*==============================
        Wishlist
    ==============================*/

    getWishlist() {
        return this.get(STORAGE_KEYS.WISHLIST, []);
    },

    saveWishlist(items = []) {
        return this.set(STORAGE_KEYS.WISHLIST, items);
    },

    addWishlist(id) {

        const wishlist = this.getWishlist();

        if (!wishlist.includes(id)) {

            wishlist.push(id);

            this.saveWishlist(wishlist);

        }

        return wishlist;

    },

    removeWishlist(id) {

        const wishlist = this
            .getWishlist()
            .filter(item => item !== id);

        this.saveWishlist(wishlist);

        return wishlist;

    },

    toggleWishlist(id) {

        let wishlist = this.getWishlist();

        if (wishlist.includes(id)) {

            wishlist = wishlist.filter(item => item !== id);

        } else {

            wishlist.push(id);

        }

        this.saveWishlist(wishlist);

        return wishlist;

    },

    /*==============================
        Cart
    ==============================*/

    getCart() {
        return this.get(STORAGE_KEYS.CART, []);
    },

    saveCart(cart = []) {
        return this.set(STORAGE_KEYS.CART, cart);
    },

    clearCart() {
        this.remove(STORAGE_KEYS.CART);
    },

    /*==============================
        Recently Viewed
    ==============================*/

    getRecentlyViewed() {
        return this.get(STORAGE_KEYS.RECENTLY_VIEWED, []);
    },

    saveRecentlyViewed(items = []) {
        return this.set(STORAGE_KEYS.RECENTLY_VIEWED, items);
    }

};


/*==================================
    Global Functions
==================================*/

function getWishlist() {
    return AppStorage.getWishlist();
}

function saveWishlist(items) {
    return AppStorage.saveWishlist(items);
}

function getCart() {
    return AppStorage.getCart();
}

function saveCart(cart) {
    return AppStorage.saveCart(cart);
}


/*==================================
    Global Export
==================================*/

window.AppStorage = AppStorage;
window.STORAGE_KEYS = STORAGE_KEYS;

console.log("✅ AppStorage Loaded");