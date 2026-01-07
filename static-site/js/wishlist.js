// static-site/js/wishlist.js
import { WishlistManager } from './state.js';
import { renderProductCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('wishlist-grid');
    const emptyState = document.getElementById('wishlist-empty');
    const countDisplay = document.getElementById('wishlist-count');

    function renderWishlist() {
        const items = WishlistManager.getWishlist();
        countDisplay.innerText = `${items.length} items saved`;

        if (items.length === 0) {
            grid.innerHTML = '';
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            grid.innerHTML = items.map(renderProductCard).join('');
        }

        if (window.lucide) window.lucide.createIcons();
    }

    // Since renderProductCard uses global functions, we need to handle updates
    window.addEventListener('wishlistUpdated', renderWishlist);

    renderWishlist();
});
