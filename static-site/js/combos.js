// static-site/js/combos.js
import { combos } from './data.js';
import { CartManager } from './state.js';

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('combos-grid');

    function renderCombos() {
        grid.innerHTML = combos.map(combo => `
            <div class="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group hover:-translate-y-2 transition-all duration-500">
                <div class="relative h-64 overflow-hidden">
                    <img src="${combo.image}" alt="${combo.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                        <div class="flex items-center gap-2 mb-1">
                            <span class="bg-brand-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Bundle Deal</span>
                        </div>
                        <h3 class="text-xl font-bold text-white mb-1">${combo.name}</h3>
                    </div>
                </div>
                <div class="p-6">
                    <p class="text-slate-500 text-sm mb-6 line-clamp-2">${combo.description}</p>
                    <div class="flex items-center justify-between mb-6">
                        <div>
                            <span class="text-2xl font-black text-brand-600">₹${combo.price}</span>
                            <span class="ml-2 text-sm text-slate-400 line-through">₹${combo.originalPrice}</span>
                        </div>
                        <div class="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded text-yellow-700">
                            <span class="text-sm font-bold">${combo.rating}</span>
                            <i data-lucide="star" class="w-4 h-4 fill-yellow-400 text-yellow-400 border-none"></i>
                        </div>
                    </div>
                    <button onclick="window.addComboToCart('${combo.id}')" class="btn-primary w-full flex items-center justify-center gap-2 py-3">
                        <i data-lucide="plus-circle" class="w-5 h-5"></i>
                        Add Combo to Cart
                    </button>
                </div>
            </div>
        `).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    window.addComboToCart = (id) => {
        const combo = combos.find(c => c.id === id);
        if (combo) {
            CartManager.addToCart(combo, 1);
            if (window.showToast) window.showToast(`Added ${combo.name} to cart!`);
            if (window.updateNavbar) window.updateNavbar();
        }
    };

    renderCombos();
});
