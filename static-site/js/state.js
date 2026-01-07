// static-site/js/state.js

// Cart Manager
export const CartManager = {
    getKey: () => 'organico_cart',

    getCart: () => {
        const cart = localStorage.getItem(CartManager.getKey());
        return cart ? JSON.parse(cart) : { items: [], total: 0 };
    },

    saveCart: (cart) => {
        localStorage.setItem(CartManager.getKey(), JSON.stringify(cart));
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
    },

    addToCart: (product, quantity = 1, selectedWeight = null) => {
        const cart = CartManager.getCart();
        const weight = selectedWeight || product.weight;
        // Search by ID and Weight to differentiate variants in cart
        const existingItem = cart.items.find(item => item.id === product.id && (item.selectedWeight === weight || item.weight === weight));

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({ ...product, quantity, selectedWeight: weight });
        }

        CartManager.updateTotals(cart);
        CartManager.saveCart(cart);
    },

    updateTotals: (cart) => {
        cart.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cart.shipping = cart.subtotal > 0 ? 50 : 0;
        cart.tax = Math.round(cart.subtotal * 0.05);
        cart.total = cart.subtotal + cart.shipping + cart.tax;
    },

    removeFromCart: (productId) => {
        const cart = CartManager.getCart();
        cart.items = cart.items.filter(item => item.id !== productId);
        CartManager.updateTotals(cart);
        CartManager.saveCart(cart);
    },

    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            CartManager.removeFromCart(productId);
            return;
        }
        const cart = CartManager.getCart();
        const item = cart.items.find(i => i.id === productId);
        if (item) {
            item.quantity = quantity;
            CartManager.updateTotals(cart);
            CartManager.saveCart(cart);
        }
    },

    clearCart: () => {
        CartManager.saveCart({ items: [], total: 0 });
    },

    getCount: () => {
        const cart = CartManager.getCart();
        return cart.items.reduce((count, item) => count + item.quantity, 0);
    }
};

// Wishlist Manager
export const WishlistManager = {
    getKey: () => 'organico_wishlist',

    getWishlist: () => {
        const list = localStorage.getItem(WishlistManager.getKey());
        return list ? JSON.parse(list) : [];
    },

    saveWishlist: (list) => {
        localStorage.setItem(WishlistManager.getKey(), JSON.stringify(list));
        window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: list }));
    },

    toggleWishlist: (product) => {
        const list = WishlistManager.getWishlist();
        const index = list.findIndex(item => item.id === product.id);

        if (index >= 0) {
            list.splice(index, 1);
        } else {
            list.push(product);
        }
        WishlistManager.saveWishlist(list);
    },

    isInWishlist: (productId) => {
        const list = WishlistManager.getWishlist();
        return list.some(item => item.id === productId);
    }
};

// Auth Manager
export const AuthManager = {
    getUser: () => {
        const user = localStorage.getItem('organico_user');
        return user ? JSON.parse(user) : null;
    },

    login: (email, password) => {
        // Mock login matching React logic
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            const { password, ...userWithoutPassword } = user;
            localStorage.setItem('organico_user', JSON.stringify(userWithoutPassword));
            return true;
        }
        return false;
    },

    logout: () => {
        localStorage.removeItem('organico_user');
        window.location.href = 'index.html';
    },

    isAuthenticated: () => !!AuthManager.getUser()
};
