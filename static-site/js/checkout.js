// static-site/js/checkout.js
import { CartManager, AuthManager } from './state.js';
import { renderCheckoutProgress } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('checkout-form');
    const orderItems = document.getElementById('order-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');
    const progressContainer = document.getElementById('checkout-progress-container');

    if (progressContainer) progressContainer.innerHTML = renderCheckoutProgress('checkout');

    function renderSummary() {
        const cart = CartManager.getCart();
        const items = cart.items;

        if (items.length === 0) {
            window.location.href = 'shop.html';
            return;
        }

        const subtotal = cart.total;
        const shipping = subtotal > 500 ? 0 : 50;
        const tax = Math.round(subtotal * 0.05);
        const total = subtotal + shipping + tax;

        orderItems.innerHTML = items.map(item => `
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-slate-50 rounded-lg overflow-hidden shrink-0">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 min-w-0">
                    <h4 class="font-bold text-sm truncate">${item.name}</h4>
                    <p class="text-xs text-slate-500">${item.weight} x ${item.quantity}</p>
                </div>
                <div class="font-bold text-sm">₹${item.price * item.quantity}</div>
            </div>
        `).join('');

        summarySubtotal.innerText = `₹${subtotal}`;
        summaryShipping.innerHTML = shipping === 0 ? '<span class="text-brand-600">FREE</span>' : `₹${shipping}`;
        summaryTotal.innerText = `₹${total}`;
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // 1. Gather Data
            const formData = new FormData(form);
            const orderData = {
                id: 'ORD' + Math.floor(Math.random() * 1000000),
                date: new Date().toLocaleDateString(),
                status: 'Processing',
                items: CartManager.getCart().items,
                total: parseInt(summaryTotal.innerText.replace('₹', '')),
                shipping: {
                    name: `${form.querySelector('input[placeholder="e.g. John"]').value} ${form.querySelector('input[placeholder="e.g. Doe"]').value}`,
                    address: form.querySelector('input[placeholder="House number and street name"]').value,
                    city: form.querySelector('input[placeholder="City"]').value,
                    pincode: form.querySelector('input[placeholder="Pincode"]').value,
                    phone: form.querySelector('input[placeholder="e.g. +91 98765 43210"]').value
                }
            };

            // 2. Save Order to localStorage
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            orders.unshift(orderData);
            localStorage.setItem('orders', JSON.stringify(orders));

            // 3. Clear Cart
            CartManager.clearCart();

            // 4. Redirect
            window.location.href = 'order-success.html?id=' + orderData.id;
        });
    }

    renderSummary();
    if (window.lucide) window.lucide.createIcons();
});
