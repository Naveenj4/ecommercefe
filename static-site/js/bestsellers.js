// static-site/js/bestsellers.js
import { products } from './data.js';
import { renderProductCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('bestsellers-grid');

    function renderBestSellers() {
        const bestSellers = products.filter(p => p.isBestSeller);
        grid.innerHTML = bestSellers.map(renderProductCard).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    renderBestSellers();
});
