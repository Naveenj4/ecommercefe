// static-site/js/shop.js
import { products, categories } from './data.js';
import { renderProductCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let currentCategory = urlParams.get('category') || 'all';
    let currentPrice = 2000;
    let currentSort = 'featured';

    const categoriesList = document.getElementById('categories-list');
    const mobileCategoriesList = document.getElementById('mobile-categories-list');
    const productGrid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-state');
    const resultsCount = document.getElementById('results-count');
    const priceRange = document.getElementById('price-range');
    const mobilePriceRange = document.getElementById('mobile-price-range');
    const priceDisplay = document.getElementById('price-display');
    const mobilePriceDisplay = document.getElementById('mobile-price-display');
    const sortSelect = document.getElementById('sort-select');
    const clearFiltersBtn = document.getElementById('clear-filters');

    // 1. Render Categories (Synchronized)
    function renderCategories() {
        const catHTML = `
            <button class="filter-btn ${currentCategory === 'all' ? 'active' : ''}" data-category="all">
                <span>All Products</span>
                <i data-lucide="chevron-right" class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></i>
            </button>
            ${categories.map(cat => `
                <button class="filter-btn ${currentCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
                    <span>${cat.name}</span>
                    <i data-lucide="chevron-right" class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"></i>
                </button>
            `).join('')}
        `;
        if (categoriesList) categoriesList.innerHTML = catHTML;
        if (mobileCategoriesList) mobileCategoriesList.innerHTML = catHTML;

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentCategory = btn.dataset.category;
                renderCategories();
                updateURL();
                renderProducts();
            });
        });
        if (window.lucide) window.lucide.createIcons();
    }

    // 2. Render Products Logic
    function renderProducts() {
        let filtered = [...products];

        // Category Filter
        if (currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === currentCategory);
        }

        // Price Filter
        filtered = filtered.filter(p => p.price <= currentPrice);

        // Sorting
        if (currentSort === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (currentSort === 'rating') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        // Update UI
        if (filtered.length === 0) {
            productGrid.innerHTML = '';
            emptyState.classList.remove('hidden');
        } else {
            emptyState.classList.add('hidden');
            productGrid.innerHTML = filtered.map(renderProductCard).join('');
        }

        resultsCount.innerText = `Showing ${filtered.length} products`;
        if (window.lucide) window.lucide.createIcons();
    }

    function updateURL() {
        const url = new URL(window.location);
        if (currentCategory === 'all') url.searchParams.delete('category');
        else url.searchParams.set('category', currentCategory);
        window.history.pushState({}, '', url);
    }

    // 3. Sync Price Range
    function syncPrice(val) {
        currentPrice = val;
        if (priceRange) priceRange.value = val;
        if (mobilePriceRange) mobilePriceRange.value = val;
        if (priceDisplay) priceDisplay.innerText = `₹${val}`;
        if (mobilePriceDisplay) mobilePriceDisplay.innerText = `₹${val}`;
        renderProducts();
    }

    if (priceRange) priceRange.addEventListener('input', (e) => syncPrice(e.target.value));
    if (mobilePriceRange) mobilePriceRange.addEventListener('input', (e) => syncPrice(e.target.value));

    // 4. Sort Selection
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // 5. Drawer Logic
    const openBtn = document.getElementById('open-filters');
    const closeBtn = document.getElementById('close-filters');
    const applyBtn = document.getElementById('apply-filters');
    const drawer = document.getElementById('filter-drawer');
    const overlay = document.getElementById('drawer-overlay');

    const toggleDrawer = (open) => {
        drawer.classList.toggle('open', open);
        overlay.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
    if (overlay) overlay.addEventListener('click', () => toggleDrawer(false));
    if (applyBtn) applyBtn.addEventListener('click', () => toggleDrawer(false));

    // 6. Clear Filters
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            currentCategory = 'all';
            currentSort = 'featured';
            syncPrice(2000);
            if (sortSelect) sortSelect.value = 'featured';
            renderCategories();
            updateURL();
            renderProducts();
        });
    }

    // Initial Render
    renderCategories();
    renderProducts();
});
