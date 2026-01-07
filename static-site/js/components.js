// static-site/js/components.js
import { CartManager, AuthManager, WishlistManager } from './state.js';

export function renderNavbar(scrolled = false, location = '/') {
    const user = AuthManager.getUser();
    const cartCount = CartManager.getCount();
    const categories = JSON.parse(localStorage.getItem('categories') || '[]');

    return `
    <nav class="fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white shadow-sm py-5'}">
        <div class="max-w-7xl mx-auto px-4 md:px-8 w-full">
            <div class="flex justify-between items-center gap-8">
                <!-- Logo -->
                <a href="index.html" class="flex items-center gap-2 group flex-shrink-0">
                    <div class="w-10 h-10 bg-gradient-to-tr from-brand-400 to-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-200 transition-transform group-hover:scale-105 group-hover:rotate-3">
                        O
                    </div>
                    <span class="text-2xl font-bold tracking-tight text-slate-800">Organico</span>
                </a>

                <!-- Desktop Navigation -->
                <div class="hidden md:flex items-center gap-4 lg:gap-8 flex-1 justify-center">
                    <a href="index.html" class="text-sm font-semibold transition-colors relative group whitespace-nowrap ${location === '/' || location === '/index.html' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}">
                        Home
                        ${location === '/' || location === '/index.html' ? '<span class="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-500 rounded-full"></span>' : ''}
                    </a>

                    <div class="relative group/dropdown">
                        <button class="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors py-4">
                            Categories
                            <i data-lucide="chevron-down" class="w-4 h-4 group-hover/dropdown:rotate-180 transition-transform duration-300"></i>
                        </button>
                        <div class="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 transform origin-top translate-y-2 group-hover/dropdown:translate-y-0 z-50">
                            <div class="p-2">
                                <a href="shop.html?category=all" class="block px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">All Products</a>
                                ${categories.map(cat => `
                                    <a href="shop.html?category=${cat.id}" class="block px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">${cat.name}</a>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <a href="best-sellers.html" class="hidden lg:block text-sm font-semibold transition-colors relative group whitespace-nowrap ${location === '/best-sellers.html' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}">Best Selling</a>
                    <a href="combos.html" class="hidden lg:block text-sm font-semibold transition-colors relative group whitespace-nowrap ${location === '/combos.html' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}">Combos</a>
                    <a href="track-order.html" class="text-sm font-semibold transition-colors relative group whitespace-nowrap ${location === '/track-order.html' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}">Track Order</a>
                </div>

                <!-- Right Actions -->
                <div class="flex items-center gap-3 flex-shrink-0">
                    <div class="hidden md:block relative">
                        <input type="text" id="navbar-search-input" placeholder="Search products..." class="w-64 px-4 py-2 pl-10 bg-slate-50 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-all">
                        <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4"></i>
                        <div id="navbar-search-results" class="absolute top-full mt-2 w-full bg-white rounded-md shadow-xl border border-slate-100 overflow-hidden z-[100] hidden"></div>
                    </div>

                    <a href="wishlist.html" class="p-2 text-slate-700 hover:text-brand-600 transition-all relative">
                        <i data-lucide="heart" class="w-5 h-5 stroke-2"></i>
                    </a>

                    <a href="cart.html" class="p-2 text-slate-700 hover:text-brand-600 transition-all relative">
                        <i data-lucide="shopping-cart" class="w-5 h-5 stroke-2"></i>
                        ${cartCount > 0 ? `<span class="absolute -top-1 -right-1 w-5 h-5 bg-brand-600 text-white text-xs rounded-full flex items-center justify-center font-bold">${cartCount}</span>` : ''}
                    </a>

                    ${user ? `
                        <a href="profile.html" class="p-2 text-slate-700 hover:text-brand-600 transition-all">
                            <i data-lucide="user" class="w-5 h-5 stroke-2"></i>
                        </a>
                    ` : `
                        <a href="auth.html" class="hidden md:block px-6 py-2 bg-brand-600 text-white rounded-full font-bold hover:bg-brand-700 transition-all hover:shadow-lg active:scale-95 text-center">Login</a>
                    `}
                </div>
            </div>

            <!-- Mobile Search Bar -->
            <div class="md:hidden mt-3 pb-1">
                <div class="relative w-full">
                    <input type="text" id="mobile-search-input" placeholder="Search..." class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-200 rounded-md text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all shadow-sm">
                    <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4"></i>
                    <div id="mobile-search-results" class="absolute top-full mt-2 w-full bg-white rounded-md shadow-xl border border-brand-100 overflow-hidden z-[100] hidden"></div>
                </div>
            </div>
        </div>

        <!-- Mobile Bottom Navigation -->
        <div class="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 z-[100] flex justify-between items-center px-6 py-2 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <a href="index.html" class="flex flex-col items-center gap-1 ${location === '/' || location === '/index.html' ? 'text-brand-600' : 'text-slate-500'}">
                <i data-lucide="home" class="w-5 h-5 ${location === '/' || location === '/index.html' ? 'fill-current' : ''}"></i>
                <span class="text-[10px] font-bold">Home</span>
            </a>
            <a href="shop.html" class="flex flex-col items-center gap-1 ${location === '/shop.html' ? 'text-brand-600' : 'text-slate-500'}">
                <i data-lucide="store" class="w-5 h-5 ${location === '/shop.html' ? 'fill-current' : ''}"></i>
                <span class="text-[10px] font-bold">Shop</span>
            </a>
            <a href="offers.html" class="flex flex-col items-center gap-1 ${location === '/offers.html' ? 'text-brand-600' : 'text-slate-500'}">
                <i data-lucide="tag" class="w-5 h-5 ${location === '/offers.html' ? 'fill-current' : ''}"></i>
                <span class="text-[10px] font-bold">Offers</span>
            </a>
            <a href="profile.html" class="flex flex-col items-center gap-1 ${location === '/profile.html' ? 'text-brand-600' : 'text-slate-500'}">
                <i data-lucide="user" class="w-5 h-5 ${location === '/profile.html' ? 'fill-current' : ''}"></i>
                <span class="text-[10px] font-bold">Profile</span>
            </a>
            <a href="cart.html" class="flex flex-col items-center gap-1 ${location === '/cart.html' ? 'text-brand-600' : 'text-slate-500'} relative">
                <i data-lucide="shopping-bag" class="w-5 h-5 ${location === '/cart.html' ? 'fill-current' : ''}"></i>
                ${cartCount > 0 ? `<span class="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">${cartCount}</span>` : ''}
                <span class="text-[10px] font-bold">Bag</span>
            </a>
        </div>
    </nav>
    `;
}

export function renderFooter() {
    return `
    <footer class="bg-brand-900 text-brand-100 pt-16 pb-24 md:pb-8">
        <div class="max-w-7xl mx-auto px-4 md:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                <div class="space-y-4">
                    <div class="flex items-center gap-2 mb-4">
                        <div class="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-brand-600 font-bold text-lg">O</div>
                        <h3 class="text-2xl font-bold text-white">Organico</h3>
                    </div>
                    <p class="text-brand-200 leading-relaxed text-sm">
                        Bringing the purest essence of nature directly to your home. 100% Organic, Ethically Sourced, and Premium Quality.
                    </p>
                    <div class="flex gap-4 pt-2">
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all text-white"><i data-lucide="instagram" class="w-5 h-5"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all text-white"><i data-lucide="facebook" class="w-5 h-5"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all text-white"><i data-lucide="twitter" class="w-5 h-5"></i></a>
                    </div>
                </div>
                <div>
                    <h4 class="text-lg font-bold text-white mb-6">Quick Links</h4>
                    <ul class="space-y-3 text-sm">
                        <li><a href="index.html" class="hover:text-white transition-colors">Home</a></li>
                        <li><a href="shop.html" class="hover:text-white transition-colors">All Products</a></li>
                        <li><a href="best-sellers.html" class="hover:text-white transition-colors">Best Sellers</a></li>
                        <li><a href="combos.html" class="hover:text-white transition-colors">Special Combos</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-bold text-white mb-6">Categories</h4>
                    <ul class="space-y-3 text-sm">
                        <li><a href="shop.html?category=rice" class="hover:text-white transition-colors">Rice & Grains</a></li>
                        <li><a href="shop.html?category=millets" class="hover:text-white transition-colors">Millets</a></li>
                        <li><a href="shop.html?category=oils" class="hover:text-white transition-colors">Cold Pressed Oils</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-bold text-white mb-6">Contact Us</h4>
                    <ul class="space-y-4 text-sm">
                        <li class="flex items-start gap-3"><i data-lucide="map-pin" class="text-brand-400 w-5 h-5 mt-0.5"></i><span>123 Organic Farms Rd, Green Valley, CA 90210</span></li>
                        <li class="flex items-center gap-3"><i data-lucide="phone" class="text-brand-400 w-5 h-5"></i><span>+1 (555) 123-4567</span></li>
                        <li class="flex items-center gap-3"><i data-lucide="mail" class="text-brand-400 w-5 h-5"></i><span>hello@organicostore.com</span></li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-300">
                <p>© 2024 Organico. All rights reserved.</p>
                <div class="flex gap-6">
                    <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
    `;
}

export function renderProductCard(product) {
    const isWishlisted = WishlistManager.isInWishlist(product.id);
    return `
    <div 
        onclick="if(!event.target.closest('button') && !event.target.closest('i')) window.location.href='product.html?id=${product.id}'"
        class="bg-white rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300 relative border border-transparent hover:border-brand-100 flex flex-col h-full text-left cursor-pointer"
    >
        <!-- Product Image -->
        <div class="relative h-40 md:h-56 overflow-hidden bg-slate-50">
            <img
                src="${product.image || 'https://placehold.co/600x600/f8f8f8/e0e0e0?text=Product'}"
                alt="${product.name}"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <!-- Badges -->
            <div class="absolute top-3 left-3 flex flex-col gap-2">
                ${product.isBestSeller ? `
                    <span class="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                        Best Seller
                    </span>
                ` : ''}
            </div>
            
            <!-- Desktop Hover Actions -->
            <div class="hidden md:flex absolute bottom-3 left-1/2 -translate-x-1/2 w-[90%] gap-2 translate-y-[120%] group-hover:translate-y-0 transition-transform duration-300 z-10">
                <button
                    onclick="event.stopPropagation(); window.addToCart(${product.id})"
                    class="flex-1 bg-white/90 backdrop-blur-sm text-slate-800 py-2 rounded-full font-bold text-xs hover:bg-brand-500 hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                    <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i> Add
                </button>
                <button
                    onclick="event.stopPropagation(); window.toggleWishlist(${product.id})"
                    class="w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-red-50 transition-colors"
                >
                    <i data-lucide="heart" class="w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-600'}"></i>
                </button>
                <button
                    onclick="event.stopPropagation(); if(window.openQuickView) window.openQuickView(${product.id})"
                    class="w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-blue-50 transition-colors"
                >
                    <i data-lucide="eye" class="w-4 h-4 text-slate-600 hover:text-blue-600"></i>
                </button>
            </div>
        </div>

        <!-- Content -->
        <div class="p-4 flex-1 flex flex-col">
            <div class="mb-2">
                <h3 class="font-bold text-slate-800 leading-tight group-hover:text-brand-600 transition-colors line-clamp-1">
                    ${product.name}
                </h3>
                <p class="text-xs text-slate-500 mt-1">${product.weight}</p>
            </div>

            <div class="flex items-center justify-between mt-auto">
                <div class="flex flex-col">
                    <span class="text-lg font-bold text-brand-900">₹${product.price}</span>
                    ${product.originalPrice && product.originalPrice > product.price ? `
                        <span class="text-xs text-slate-400 line-through">₹${product.originalPrice}</span>
                    ` : ''}
                </div>
                <div class="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                    <span class="text-xs font-bold text-green-700">${product.rating}</span>
                    <i data-lucide="star" class="text-green-600 fill-green-600 w-2.5 h-2.5"></i>
                </div>
            </div>

            <!-- Mobile Add Button -->
            <button
                onclick="event.stopPropagation(); window.addToCart(${product.id})"
                class="md:hidden w-full mt-3 py-2 bg-brand-50 text-brand-700 rounded-lg text-xs font-bold active:scale-95 transition-transform"
            >
                Add to Cart
            </button>
        </div>
    </div>
    `;
}

/**
 * Render Checkout Progress Bar
 * @param {('cart'|'checkout'|'success')} currentStep 
 */
export function renderCheckoutProgress(currentStep) {
    const steps = [
        { id: 'cart', name: 'Bag', icon: 'shopping-bag' },
        { id: 'checkout', name: 'Checkout', icon: 'credit-card' },
        { id: 'success', name: 'Order Placed', icon: 'check-circle' }
    ];

    const currentIdx = steps.findIndex(s => s.id === currentStep);

    return `
        <div class="max-w-xl mx-auto mb-12">
            <div class="flex items-center justify-between relative">
                <!-- Background Rail -->
                <div class="absolute top-6 left-0 w-full h-0.5 bg-slate-200"></div>
                <!-- Progress Rail -->
                <div class="absolute top-6 left-0 h-0.5 bg-brand-600 transition-all duration-700" style="width: ${currentIdx === 0 ? '0%' : currentIdx === 1 ? '50%' : '100%'}"></div>
                
                ${steps.map((step, i) => {
        const isCompleted = i < currentIdx;
        const isActive = i === currentIdx;
        return `
                        <div class="flex flex-col items-center relative z-10 w-24">
                            <div class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 bg-white border-2 ${isCompleted || isActive ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-200 text-slate-400'} ${isActive ? 'shadow-lg shadow-brand-200 scale-110' : ''}">
                                <i data-lucide="${isCompleted ? 'check' : step.icon}" class="w-5 h-5"></i>
                            </div>
                            <span class="mt-3 text-[10px] font-bold uppercase tracking-widest text-center ${isActive ? 'text-brand-600' : 'text-slate-400'}">${step.name}</span>
                        </div>
                    `;
    }).join('')}
            </div>
        </div>
    `;
}
