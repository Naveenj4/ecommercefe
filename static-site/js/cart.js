// static-site/js/cart.js
import { CartManager } from './state.js';
import { renderCheckoutProgress } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-container');
    const cartEmpty = document.getElementById('cart-empty');
    const progressContainer = document.getElementById('checkout-progress-container');

    if (progressContainer) progressContainer.innerHTML = renderCheckoutProgress('cart');

    function renderCart() {
        const cart = CartManager.getCart();
        const items = cart.items;

        if (items.length === 0) {
            cartContainer.classList.add('hidden');
            cartEmpty.classList.remove('hidden');
            return;
        }

        cartEmpty.classList.add('hidden');
        cartContainer.classList.remove('hidden');

        const subtotal = cart.total;
        const shipping = subtotal > 500 ? 0 : 50;
        const tax = Math.round(subtotal * 0.05);
        const total = subtotal + shipping + tax;

        cartContainer.innerHTML = `
            <!-- Items List -->
            <div class="lg:col-span-2 space-y-4">
                ${items.map(item => `
                    <div class="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100 flex gap-4 md:gap-6 cart-item">
                        <div class="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-slate-50 shrink-0">
                            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                        </div>
                        <div class="flex-1">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h3 class="font-bold text-slate-800 text-lg">${item.name}</h3>
                                    <p class="text-slate-500 text-sm">${item.weight}</p>
                                </div>
                                <button onclick="window.removeItem(${item.id})" class="text-slate-400 hover:text-red-500 transition-colors">
                                    <i data-lucide="trash-2" class="w-5 h-5"></i>
                                </button>
                            </div>
                            <div class="flex justify-between items-end mt-4">
                                <div class="qty-control">
                                    <button onclick="window.updateQty(${item.id}, ${item.quantity - 1})" class="qty-btn"><i data-lucide="minus" class="w-4 h-4"></i></button>
                                    <span class="px-3 font-bold text-sm">${item.quantity}</span>
                                    <button onclick="window.updateQty(${item.id}, ${item.quantity + 1})" class="qty-btn"><i data-lucide="plus" class="w-4 h-4"></i></button>
                                </div>
                                <div class="text-right">
                                    <p class="text-lg font-bold text-brand-600">₹${item.price * item.quantity}</p>
                                    <p class="text-xs text-slate-400">₹${item.price} each</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <!-- Summary -->
            <div class="lg:col-span-1">
                <div class="bg-white rounded-3xl p-6 shadow-lg border border-slate-100 checkout-summary">
                    <h2 class="text-xl font-bold mb-6">Order Summary</h2>
                    <div class="space-y-4 mb-6">
                        <div class="flex justify-between text-slate-600">
                            <span>Subtotal</span>
                            <span class="font-bold">₹${subtotal}</span>
                        </div>
                        <div class="flex justify-between text-slate-600">
                            <span>Shipping</span>
                            <span class="font-bold">${shipping === 0 ? '<span class="text-brand-600 italic">FREE</span>' : '₹' + shipping}</span>
                        </div>
                        <div class="flex justify-between text-slate-600">
                            <span>Estimated Tax (5%)</span>
                            <span class="font-bold">₹${tax}</span>
                        </div>
                        <div class="border-t border-slate-100 pt-4 flex justify-between">
                            <span class="text-lg font-bold">Total</span>
                            <span class="text-2xl font-bold text-brand-600">₹${total}</span>
                        </div>
                    </div>
                    
                    <div class="mb-6">
                        <label class="block text-sm font-bold text-slate-600 mb-2">Promo Code</label>
                        <div class="flex gap-2">
                            <input type="text" id="coupon-input" placeholder="Try SAVE10" class="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-brand-500 transition-colors uppercase">
                            <button id="apply-coupon" class="bg-slate-800 text-white px-6 rounded-xl font-bold text-sm hover:bg-slate-900 transition-colors">Apply</button>
                        </div>
                        <p id="coupon-msg" class="text-xs mt-2 hidden"></p>
                    </div>

                    <div class="mb-6 pt-4 border-t border-slate-100 space-y-2 hidden" id="discount-row">
                        <div class="flex justify-between text-green-600">
                            <span class="font-bold flex items-center gap-1"><i data-lucide="tag" class="w-3 h-3"></i> Discount</span>
                            <span class="font-bold" id="discount-amount">-₹0</span>
                        </div>
                    </div>

                    <a href="checkout.html" class="btn-primary w-full flex items-center justify-center gap-2 py-4">
                        Checkout Now
                        <i data-lucide="arrow-right" class="w-5 h-5"></i>
                    </a>
                    
                    <p class="text-center mt-4 text-xs text-slate-400 items-center justify-center flex gap-1">
                        <i data-lucide="shield-check" class="w-3 h-3"></i>
                        Secure checkout powered by Stripe
                    </p>
                </div>
            </div>
        `;

        if (window.lucide) window.lucide.createIcons();

        // Coupon Logic
        const applyBtn = document.getElementById('apply-coupon');
        const input = document.getElementById('coupon-input');
        const msg = document.getElementById('coupon-msg');
        const discountRow = document.getElementById('discount-row');
        const discountAmt = document.getElementById('discount-amount');
        const totalEl = document.querySelector('.text-2xl.font-bold.text-brand-600');

        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                const code = input.value.trim().toUpperCase();
                let discount = 0;

                if (code === 'SAVE10') {
                    discount = Math.round(total * 0.10);
                    msg.className = "text-xs mt-2 text-green-600 font-bold flex items-center gap-1";
                    msg.innerHTML = '<i data-lucide="check" class="w-3 h-3"></i> Coupon Applied: 10% Off';
                } else if (code === 'ORGANIC20') {
                    discount = Math.round(total * 0.20);
                    msg.className = "text-xs mt-2 text-green-600 font-bold flex items-center gap-1";
                    msg.innerHTML = '<i data-lucide="check" class="w-3 h-3"></i> Coupon Applied: 20% Off';
                } else {
                    msg.className = "text-xs mt-2 text-red-500 font-bold";
                    msg.innerText = "Invalid coupon code";
                    msg.classList.remove('hidden');
                    discountRow.classList.add('hidden');
                    totalEl.innerText = `₹${total}`;
                    return;
                }

                msg.classList.remove('hidden');
                discountRow.classList.remove('hidden');
                discountAmt.innerText = `-₹${discount}`;
                totalEl.innerText = `₹${total - discount}`;
                if (window.lucide) window.lucide.createIcons();
            });
        }
    }

    // Global Action Handlers
    window.updateQty = (id, q) => {
        CartManager.updateQuantity(id, q);
        renderCart();
        // Update Nav
        const navCount = document.getElementById('nav-cart-count');
        if (navCount) navCount.innerText = CartManager.getCount();
    };

    window.removeItem = (id) => {
        CartManager.removeFromCart(id);
        renderCart();
        // Update Nav
        const navCount = document.getElementById('nav-cart-count');
        if (navCount) {
            const count = CartManager.getCount();
            if (count > 0) navCount.innerText = count;
            else navCount.remove();
        }
    };

    renderCart();
});
