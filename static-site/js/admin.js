// static-site/js/admin.js
import { AuthManager } from './state.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Auth Check
    const user = AuthManager.getUser();
    if (!user || user.role !== 'admin') {
        window.location.href = 'auth.html';
        return;
    }

    // 2. State & DOM
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    let categories = JSON.parse(localStorage.getItem('categories') || '[]');
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    let offers = JSON.parse(localStorage.getItem('offers') || '[]');
    let combos = JSON.parse(localStorage.getItem('combos') || '[]');
    let customers = JSON.parse(localStorage.getItem('users') || '[]').filter(u => u.role !== 'admin');

    const tabs = document.querySelectorAll('.admin-nav-link[data-tab]');
    const sections = {
        dashboard: document.getElementById('tab-dashboard'),
        products: document.getElementById('tab-products'),
        stock: document.getElementById('tab-stock'),
        categories: document.getElementById('tab-categories'),
        offers: document.getElementById('tab-offers'),
        combos: document.getElementById('tab-combos'),
        orders: document.getElementById('tab-orders'),
        customers: document.getElementById('tab-customers'),
        settings: document.getElementById('tab-settings')
    };

    const tabTitle = document.getElementById('tab-title');
    const tabSubtitle = document.getElementById('tab-subtitle');

    // 3. Navigation
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            Object.values(sections).forEach(s => s && s.classList.add('hidden'));
            if (sections[tabName]) sections[tabName].classList.remove('hidden');

            tabTitle.innerText = tabName.charAt(0).toUpperCase() + tabName.slice(1);
            tabSubtitle.innerText = `Manage your ${tabName}`;

            if (tabName === 'dashboard') updateDashboard();
            if (tabName === 'products') renderProducts();
            if (tabName === 'stock') renderStock();
            if (tabName === 'categories') renderCategories();
            if (tabName === 'offers') renderOffers();
            if (tabName === 'combos') renderCombos();
            if (tabName === 'orders') renderOrders();
            if (tabName === 'customers') renderCustomers();
        });
    });

    // 4. Render Logic
    function renderProducts() {
        const tbody = document.getElementById('products-tbody');
        tbody.innerHTML = products.map(p => `
            <tr>
                <td>
                    <div class="flex items-center gap-3">
                        <img src="${p.image}" class="w-10 h-10 rounded-lg object-cover">
                        <span class="font-bold">${p.name}</span>
                    </div>
                </td>
                <td><span class="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold">${p.category}</span></td>
                <td><span class="font-bold">₹${p.price}</span></td>
                <td>
                    <div class="flex items-center gap-1 text-yellow-600">
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                        <span class="text-xs font-bold">${p.rating}</span>
                    </div>
                </td>
                <td>
                    <div class="flex gap-2">
                        <button onclick="window.editProduct(${p.id})" class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><i data-lucide="edit-2" class="w-4 h-4"></i></button>
                        <button onclick="window.deleteProduct(${p.id})" class="p-2 text-red-600 hover:bg-red-50 rounded-lg"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    function renderStock() {
        const tbody = document.getElementById('stock-tbody');
        tbody.innerHTML = products.map(p => {
            const stock = p.stock || 15;
            const status = stock > 10 ? 'In Stock' : stock > 0 ? 'Low Stock' : 'Out of Stock';
            const color = stock > 10 ? 'green' : stock > 0 ? 'amber' : 'red';
            return `
                <tr>
                    <td><div class="flex items-center gap-3"><img src="${p.image}" class="w-8 h-8 rounded-lg object-cover"><span class="font-bold text-sm">${p.name}</span></div></td>
                    <td><span class="font-bold">${stock} units</span></td>
                    <td><span class="bg-${color}-50 text-${color}-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">${status}</span></td>
                    <td><button onclick="window.restock(${p.id})" class="text-brand-600 font-bold text-xs hover:underline">Add Stock</button></td>
                </tr>
            `;
        }).join('');
    }

    function renderOffers() {
        const grid = document.getElementById('offers-grid');
        grid.innerHTML = offers.length ? offers.map(o => `
            <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden group">
                <div class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="window.deleteOffer('${o.id}')" class="p-2 bg-red-50 text-red-500 rounded-xl hover:bg-red-100"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </div>
                <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center font-black text-xs uppercase">${o.code}</div>
                    <div>
                        <h4 class="font-bold text-slate-900">${o.discount}% Off</h4>
                        <p class="text-xs text-slate-400">${o.type.toUpperCase()}</p>
                    </div>
                </div>
            </div>
        `).join('') : '<p class="text-slate-400 col-span-3 text-center py-10">No active offers</p>';
        if (window.lucide) window.lucide.createIcons();
    }

    function renderCombos() {
        const grid = document.getElementById('combos-grid');
        grid.innerHTML = combos.length ? combos.map(c => `
             <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden group">
                <div class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="window.deleteCombo('${c.id}')" class="p-2 bg-red-50 text-red-500 rounded-xl hover:bg-red-100"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </div>
                <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center font-black"><i data-lucide="gift" class="w-6 h-6"></i></div>
                    <div>
                        <h4 class="font-bold text-slate-900 line-clamp-1">${c.name}</h4>
                        <p class="text-xs text-slate-400">₹${c.price} (${c.products.length} Items)</p>
                    </div>
                </div>
            </div>
        `).join('') : '<p class="text-slate-400 col-span-3 text-center py-10">No active combos</p>';
        if (window.lucide) window.lucide.createIcons();
    }

    function renderCustomers() {
        const tbody = document.getElementById('customers-tbody');
        tbody.innerHTML = customers.map(u => `
            <tr>
                <td><span class="font-bold">${u.name || 'Anonymous'}</span></td>
                <td><span class="text-slate-500 text-sm">${u.email}</span></td>
                <td><span class="font-bold">${orders.filter(o => o.shipping.phone === u.phone).length}</span></td>
                <td><span class="text-xs text-slate-400">Jan 2024</span></td>
                <td><button class="p-2 text-slate-400 hover:text-brand-600"><i data-lucide="mail" class="w-4 h-4"></i></button></td>
            </tr>
        `).join('');
        if (window.lucide) window.lucide.createIcons();
    }

    function updateDashboard() {
        document.getElementById('stat-products').innerText = products.length;
        document.getElementById('stat-orders').innerText = orders.length;
    }

    // Window Globals for Table Actions
    window.restock = (id) => {
        products = products.map(p => p.id === id ? { ...p, stock: (p.stock || 0) + 10 } : p);
        localStorage.setItem('products', JSON.stringify(products));
        renderStock();
    };

    window.deleteOffer = (id) => {
        offers = offers.filter(o => o.id !== id);
        localStorage.setItem('offers', JSON.stringify(offers));
        renderOffers();
    };

    window.deleteCombo = (id) => {
        combos = combos.filter(c => c.id !== id);
        localStorage.setItem('combos', JSON.stringify(combos));
        renderCombos();
    };

    // Fix Product Edit/Delete (already in original admin.js)
    window.editProduct = (id) => {
        const p = products.find(x => x.id === id);
        if (!p) return;
        document.getElementById('product-modal-title').innerText = 'Edit Product';
        document.getElementById('edit-id').value = p.id;
        document.getElementById('p-name').value = p.name;
        document.getElementById('p-category').value = p.category;
        document.getElementById('p-price').value = p.price;
        document.getElementById('p-original').value = p.originalPrice;
        document.getElementById('p-weight').value = p.weight;
        document.getElementById('p-description').value = p.description;
        document.getElementById('p-image').value = p.image;
        document.getElementById('product-modal').classList.remove('hidden');
    };

    window.closeModals = () => {
        document.getElementById('product-modal').classList.add('hidden');
    };

    // Init
    updateDashboard();
    if (window.lucide) window.lucide.createIcons();
});
