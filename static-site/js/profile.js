// static-site/js/profile.js
import { AuthManager } from './state.js';

document.addEventListener('DOMContentLoaded', () => {
    const user = AuthManager.getUser();
    if (!user) {
        window.location.href = 'auth.html';
        return;
    }

    // 1. Populate User Info
    document.getElementById('user-name').innerText = user.name;
    document.getElementById('user-email').innerText = user.email;
    document.getElementById('user-initial').innerText = user.name.charAt(0).toUpperCase();

    // 2. Tab Switching
    const tabs = document.querySelectorAll('.profile-nav-btn[data-tab]');
    const sections = {
        profile: document.getElementById('profile-section'),
        orders: document.getElementById('orders-section')
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            if (!sections[tabName]) return;

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            Object.values(sections).forEach(s => s.classList.add('hidden'));
            sections[tabName].classList.remove('hidden');

            if (tabName === 'orders') renderOrders();
        });
    });

    // 3. Render Orders
    function renderOrders() {
        const ordersList = document.getElementById('orders-list');
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');

        if (orders.length === 0) {
            ordersList.innerHTML = `
                <div class="bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-100">
                    <div class="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                        <i data-lucide="package-x" class="w-8 h-8"></i>
                    </div>
                    <h3 class="font-bold text-lg mb-1">No orders yet</h3>
                    <p class="text-slate-500 mb-6">Explore our products and place your first order!</p>
                    <a href="shop.html" class="text-brand-600 font-bold hover:underline">Shop Now</a>
                </div>
            `;
        } else {
            ordersList.innerHTML = orders.map(order => `
                <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div class="flex flex-wrap justify-between items-center gap-4 mb-6">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-500 font-bold">#</div>
                            <div>
                                <h3 class="font-bold text-slate-800">${order.id}</h3>
                                <p class="text-xs text-slate-400">${order.date}</p>
                            </div>
                        </div>
                        <span class="order-badge badge-${order.status.toLowerCase()}">${order.status}</span>
                    </div>
                    
                    <div class="space-y-3 mb-6">
                        ${order.items.map(item => `
                            <div class="flex justify-between items-center text-sm font-medium">
                                <span class="text-slate-600">${item.name} <span class="text-slate-400">× ${item.quantity}</span></span>
                                <span>₹${item.price * item.quantity}</span>
                            </div>
                        `).join('')}
                    </div>

                    <div class="pt-4 border-t border-slate-50 flex justify-between items-center">
                        <span class="text-slate-500 font-bold">Total Amount</span>
                        <span class="text-xl font-bold text-brand-600">₹${order.total}</span>
                    </div>
                </div>
            `).join('');
        }
        if (window.lucide) window.lucide.createIcons();
    }

    // 4. Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        AuthManager.logout();
    });

    if (window.lucide) window.lucide.createIcons();
});
