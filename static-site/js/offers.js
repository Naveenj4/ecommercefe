// static-site/js/offers.js
import { products } from './data.js';
import { renderProductCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('offers-grid');

    function renderOffers() {
        // Filter products with a discount of at least 15%
        const offerProducts = products.filter(p => {
            const discount = ((p.originalPrice - p.price) / p.originalPrice) * 100;
            return discount >= 15;
        });

        grid.innerHTML = offerProducts.map(renderProductCard).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    renderOffers();
});
