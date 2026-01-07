// static-site/js/common.js
import { renderNavbar, renderFooter } from './components.js';
import { initData } from './api.js';
import { CartManager, WishlistManager, AuthManager } from './state.js';
import { products } from './data.js';
import { QuickViewManager } from './quickview.js';

document.addEventListener('DOMContentLoaded', () => {
    // 0. Init Quick View
    new QuickViewManager();

    // 1. Initialize data in localStorage if not present
    initData();

    // 2. Render Global Layout
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    const updateNavbar = () => {
        if (navbarPlaceholder) {
            navbarPlaceholder.innerHTML = renderNavbar(window.scrollY > 20, window.location.pathname);
            if (window.lucide) window.lucide.createIcons();
            initSearch(); // Re-initialize search after render
        }
    };

    updateNavbar();
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = renderFooter();
        if (window.lucide) window.lucide.createIcons();
    }

    // 3. Scroll Header Effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 20;
        if (scrolled !== (lastScroll > 20)) {
            updateNavbar();
        }
        lastScroll = window.scrollY;
    });

    // 4. Cart Update Listener
    window.addEventListener('cartUpdated', () => {
        updateNavbar();
    });

    // 4. Global Actions
    window.addToCart = (id, quantity = 1, weight = null) => {
        const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
        const product = allProducts.find(p => p.id == id);
        if (product) {
            CartManager.addToCart(product, quantity, weight);
            updateNavbar();
            showToast(`Added ${product.name} to cart!`);
        } else {
            // Fallback for combos or other data
            const allCombos = JSON.parse(localStorage.getItem('combos') || '[]');
            const combo = allCombos.find(c => c.id == id);
            if (combo) {
                CartManager.addToCart(combo, quantity, weight);
                updateNavbar();
                showToast(`Added ${combo.name} to cart!`);
            }
        }
    };

    window.toggleWishlist = (id) => {
        const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
        const product = allProducts.find(p => p.id == id);
        if (product) {
            WishlistManager.toggleWishlist(product);
            updateNavbar();
            const isIn = WishlistManager.isInWishlist(id);
            showToast(isIn ? 'Added to wishlist!' : 'Removed from wishlist!');
        }
    };

    // 5. Search Logic
    function initSearch() {
        const desktopInput = document.getElementById('navbar-search-input');
        const desktopResults = document.getElementById('navbar-search-results');
        const mobileInput = document.getElementById('mobile-search-input');
        const mobileResults = document.getElementById('mobile-search-results');

        const handleSearch = (input, resultsContainer) => {
            if (!input || !resultsContainer) return;

            input.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase().trim();
                if (query.length < 2) {
                    resultsContainer.classList.add('hidden');
                    return;
                }

                const filtered = products.filter(p =>
                    p.name.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query)
                ).slice(0, 5);

                if (filtered.length > 0) {
                    resultsContainer.innerHTML = filtered.map(p => `
                        <a href="product.html?id=${p.id}" class="flex items-center gap-3 p-3 hover:bg-slate-50 transition-colors border-b last:border-0 border-slate-100">
                            <img src="${p.image}" class="w-10 h-10 rounded-lg object-cover" />
                            <div>
                                <p class="text-sm font-bold text-slate-800">${p.name}</p>
                                <p class="text-xs text-brand-600 font-semibold">₹${p.price}</p>
                            </div>
                        </a>
                    `).join('');
                    resultsContainer.classList.remove('hidden');
                } else {
                    resultsContainer.innerHTML = '<div class="p-4 text-sm text-slate-500 text-center">No products found</div>';
                    resultsContainer.classList.remove('hidden');
                }
            });

            // Close on click outside
            document.addEventListener('click', (e) => {
                if (!input.contains(e.target) && !resultsContainer.contains(e.target)) {
                    resultsContainer.classList.add('hidden');
                }
            });
        };

        handleSearch(desktopInput, desktopResults);
        handleSearch(mobileInput, mobileResults);
    }

    // 6. Toast Utility
    function showToast(message) {
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.className = 'fixed bottom-24 md:bottom-8 right-8 z-[1000] flex flex-col gap-2';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = 'bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up';
        toast.innerHTML = `
            <i data-lucide="check-circle" class="w-5 h-5 text-brand-400"></i>
            <span class="text-sm font-medium">${message}</span>
        `;
        toastContainer.appendChild(toast);
        if (window.lucide) window.lucide.createIcons();

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            toast.style.transition = 'all 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // Expose to window
    window.showToast = showToast;
    window.updateNavbar = updateNavbar;
});
