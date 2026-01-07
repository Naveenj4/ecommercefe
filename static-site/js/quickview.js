import { CartManager } from './state.js';
import { products, combos } from './data.js';

export class QuickViewManager {
    constructor() {
        this.modalId = 'quick-view-modal';
        this.injectModal();
        this.bindEvents();
    }

    injectModal() {
        if (document.getElementById(this.modalId)) return;

        const modalHTML = `
            <div id="${this.modalId}" class="fixed inset-0 z-[1000] hidden">
                <!-- Backdrop -->
                <div class="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity opacity-0" id="qv-backdrop"></div>
                
                <!-- Modal Content -->
                <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl transform scale-95 opacity-0 transition-all duration-300 flex flex-col md:flex-row" id="qv-content">
                    
                    <button id="qv-close" class="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <i data-lucide="x" class="w-6 h-6"></i>
                    </button>

                    <!-- Image Section -->
                    <div class="md:w-1/2 bg-slate-50 relative h-64 md:h-auto">
                        <img id="qv-image" src="" alt="Product" class="w-full h-full object-cover">
                        <div class="absolute top-4 left-4" id="qv-badges"></div>
                    </div>

                    <!-- Details Section -->
                    <div class="md:w-1/2 p-6 md:p-10 flex flex-col">
                        <div class="mb-1">
                            <span id="qv-category" class="text-xs font-bold text-brand-600 uppercase tracking-wider"></span>
                        </div>
                        <h2 id="qv-name" class="text-2xl md:text-3xl font-bold text-slate-900 mb-2"></h2>
                        
                        <div class="flex items-center gap-2 mb-4">
                            <div class="flex text-yellow-400 text-sm">
                                <i data-lucide="star" class="fill-current w-4 h-4"></i>
                                <span id="qv-rating" class="text-slate-700 font-bold ml-1"></span>
                            </div>
                            <span class="text-slate-300">|</span>
                            <span id="qv-reviews" class="text-slate-500 text-sm"></span>
                        </div>

                        <div class="mb-6">
                            <div class="flex items-end gap-3">
                                <span id="qv-price" class="text-3xl font-bold text-brand-700"></span>
                                <span id="qv-original-price" class="text-lg text-slate-400 line-through mb-1"></span>
                                <span id="qv-discount" class="text-sm font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg mb-1"></span>
                            </div>
                        </div>

                        <p id="qv-desc" class="text-slate-600 mb-8 leading-relaxed line-clamp-3"></p>

                        <div class="mt-auto space-y-4">
                            <!-- Variants (Simplified for Quick View) -->
                            <div id="qv-weight" class="text-sm text-slate-500 font-medium">Packing: <span class="text-slate-900">Standard</span></div>

                            <div class="flex gap-4">
                                <div class="w-32 relative">
                                    <button class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-600" onclick="window.updateQvQty(-1)">
                                        <i data-lucide="minus" class="w-4 h-4"></i>
                                    </button>
                                    <input type="number" id="qv-qty" value="1" min="1" max="10" class="w-full py-3 text-center font-bold text-slate-900 bg-slate-50 rounded-xl border-none focus:ring-0" readonly>
                                    <button class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-600" onclick="window.updateQvQty(1)">
                                        <i data-lucide="plus" class="w-4 h-4"></i>
                                    </button>
                                </div>
                                <button id="qv-add-btn" class="flex-1 bg-brand-600 text-white font-bold rounded-xl shadow-lg shadow-brand-200 hover:bg-brand-700 transition-all flex items-center justify-center gap-2 active:scale-95">
                                    <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                                    Add to Cart
                                </button>
                            </div>
                            
                            <a id="qv-link" href="#" class="block text-center text-sm font-bold text-slate-500 hover:text-brand-600 mt-4">View Full Details</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    bindEvents() {
        const modal = document.getElementById(this.modalId);
        const backdrop = document.getElementById('qv-backdrop');
        const closeBtn = document.getElementById('qv-close');

        const close = () => {
            modal.classList.add('hidden');
            backdrop.classList.remove('opacity-100');
            document.getElementById('qv-content').classList.remove('scale-100', 'opacity-100');
            document.getElementById('qv-content').classList.add('scale-95', 'opacity-0');
            document.body.style.overflow = '';
        };

        if (backdrop) backdrop.addEventListener('click', close);
        if (closeBtn) closeBtn.addEventListener('click', close);

        // Global opener
        window.openQuickView = (id) => {
            const product = products.find(p => p.id == id) || combos.find(c => c.id == id);
            if (!product) return;

            // Populate Data
            document.getElementById('qv-image').src = product.image;
            document.getElementById('qv-category').innerText = product.category || 'Combo';
            document.getElementById('qv-name').innerText = product.name;
            document.getElementById('qv-rating').innerText = product.rating || '4.5';
            document.getElementById('qv-reviews').innerText = `(${product.reviews || 85} Reviews)`;
            document.getElementById('qv-price').innerText = `₹${product.price}`;

            const origPriceEl = document.getElementById('qv-original-price');
            const discEl = document.getElementById('qv-discount');

            if (product.originalPrice && product.originalPrice > product.price) {
                origPriceEl.innerText = `₹${product.originalPrice}`;
                const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
                discEl.innerText = `-${discount}%`;
                origPriceEl.classList.remove('hidden');
                discEl.classList.remove('hidden');
            } else {
                origPriceEl.classList.add('hidden');
                discEl.classList.add('hidden');
            }

            document.getElementById('qv-desc').innerText = product.description || "Experience the pure goodness of our organic products. Sourced directly from certified farmers.";
            document.getElementById('qv-weight').innerHTML = `Packing: <span class="text-slate-900 font-bold">${product.weight || 'Standard'}</span>`;
            document.getElementById('qv-link').href = `product.html?id=${product.id}`;
            document.getElementById('qv-qty').value = 1;

            // Add to Cart Logic
            const addBtn = document.getElementById('qv-add-btn');
            addBtn.onclick = () => {
                const qty = parseInt(document.getElementById('qv-qty').value);
                window.addToCart(product.id, qty);
                close();
            };

            // Show Modal
            modal.classList.remove('hidden');
            // Slight delay for animation
            setTimeout(() => {
                backdrop.classList.add('opacity-100');
                document.getElementById('qv-content').classList.remove('scale-95', 'opacity-0');
                document.getElementById('qv-content').classList.add('scale-100', 'opacity-100');
            }, 10);
            document.body.style.overflow = 'hidden';

            if (window.lucide) window.lucide.createIcons();
        };

        window.updateQvQty = (change) => {
            const input = document.getElementById('qv-qty');
            let val = parseInt(input.value) + change;
            if (val < 1) val = 1;
            if (val > 10) val = 10;
            input.value = val;
        };
    }
}
