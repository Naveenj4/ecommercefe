// static-site/js/product.js
import { CartManager, WishlistManager } from './state.js';
import { renderProductCard } from './components.js';
import { initData } from './api.js';
import { products as staticProducts, combos as staticCombos } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Data securely
    initData();

    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');

    const loadingEl = document.getElementById('product-loading');
    const contentEl = document.getElementById('product-content');

    if (!idParam) {
        window.location.href = 'shop.html';
        return;
    }

    // Get products and combos from localStorage with Fallback
    let allProducts = JSON.parse(localStorage.getItem('products') || '[]');
    let allCombos = JSON.parse(localStorage.getItem('combos') || '[]');

    if (allProducts.length === 0) allProducts = staticProducts;
    if (allCombos.length === 0) allCombos = staticCombos;

    // Find in either products or combos
    const product = allProducts.find(p => p.id == idParam) || allCombos.find(c => c.id == idParam);

    if (!product) {
        if (loadingEl) {
            loadingEl.innerHTML = `
                <div class="text-center py-20 bg-brand-50 rounded-3xl mx-auto max-w-2xl mt-10">
                    <div class="mb-6 bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-red-500">
                        <i data-lucide="alert-circle" class="w-10 h-10"></i>
                    </div>
                    <h2 class="text-3xl font-bold text-slate-800 mb-4">Product Not Found</h2>
                    <p class="text-slate-600 mb-8 font-medium text-lg">We couldn't find the product you're looking for.</p>
                    <a href="shop.html" class="px-8 py-3 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-200 hover:bg-brand-700 transition-all">
                        Return to Shop
                    </a>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
        }
        return;
    }

    // 1. Generate Variants (MATCHES REACT LOGIC EXACTLY)
    const generateVariants = (prod) => {
        if (prod.variants && prod.variants.length > 0) return prod.variants;

        const basePrice = Number(prod.price) || 0;
        const baseOriginal = Number(prod.originalPrice) || Math.round(basePrice * 1.2);
        const category = (prod.category || 'other').toLowerCase();
        const baseWeightStr = prod.weight || '1kg';

        let baseUnitVal = 1000;
        const strWeight = String(baseWeightStr);
        if (strWeight.includes('kg')) baseUnitVal = parseFloat(strWeight) * 1000;
        else if (strWeight.includes('g')) baseUnitVal = parseFloat(strWeight);
        else if (strWeight.includes('L')) baseUnitVal = parseFloat(strWeight) * 1000;
        else if (strWeight.includes('ml')) baseUnitVal = parseFloat(strWeight);

        if (isNaN(baseUnitVal) || baseUnitVal === 0) baseUnitVal = 1000;

        const pricePerUnit = basePrice / baseUnitVal;
        const originalPrePerUnit = baseOriginal / baseUnitVal;

        let targets = [];
        if (['rice', 'millets'].includes(category)) {
            targets = [{ l: '500g', v: 500 }, { l: '1kg', v: 1000 }, { l: '5kg', v: 5000 }, { l: '10kg', v: 10000 }];
        } else if (['spices', 'snacks', 'immunity'].includes(category)) {
            targets = [{ l: '100g', v: 100 }, { l: '250g', v: 250 }, { l: '500g', v: 500 }, { l: '1kg', v: 1000 }];
        } else if (['oils', 'honey'].includes(category)) {
            targets = [{ l: '250ml', v: 250 }, { l: '500ml', v: 500 }, { l: '1L', v: 1000 }, { l: '5L', v: 5000 }];
            if (strWeight.includes('g') || strWeight.includes('kg')) {
                targets = targets.map(t => ({ l: t.l.replace('ml', 'g').replace('L', 'kg'), v: t.v }));
            }
        } else {
            return [{ weight: baseWeightStr, price: basePrice, originalPrice: baseOriginal }];
        }

        return targets.map(t => ({
            weight: t.l,
            price: Math.round(t.v * pricePerUnit),
            originalPrice: Math.round(t.v * originalPrePerUnit)
        }));
    };

    const variants = generateVariants(product);
    let selectedWeight = variants[0].weight;
    let quantity = 1;

    // 2. Element Selectors
    const elements = {
        name: document.getElementById('product-name'),
        categoryBadge: document.getElementById('product-cat'),
        tagline: document.getElementById('product-tagline'),
        image: document.getElementById('product-img'),
        price: document.getElementById('product-price'),
        originalPrice: document.getElementById('product-original'),
        discountBadge: document.getElementById('product-discount'),
        rating: document.getElementById('product-rating'),
        reviews: document.getElementById('product-reviews-count'),
        description: document.getElementById('product-desc'),
        qtyValue: document.getElementById('qty-value'),
        weightContainer: document.getElementById('weight-selection'),
        tabContent: document.getElementById('tab-content'),
        favBtn: document.getElementById('fav-btn'),
        stickyPrice: document.getElementById('sticky-price'),
        stickyOriginal: document.getElementById('sticky-original'),
        breadcrumbCategory: document.getElementById('breadcrumb-category'),
        newBadge: document.getElementById('product-new-badge'),
        bestSellerBadge: document.getElementById('product-bestseller-badge')
    };

    // 3. Update UI
    function updateUI() {
        if (!elements.name) return; // Guard clause

        const currentVariant = variants.find(v => v.weight === selectedWeight) || variants[0];

        elements.name.innerText = product.name;
        if (elements.categoryBadge) elements.categoryBadge.innerText = product.category || 'Organico';
        if (elements.tagline) elements.tagline.innerText = product.tagline || '100% Organic & Chemical Free';

        elements.image.src = product.image;
        elements.price.innerText = `₹${currentVariant.price}`;
        if (elements.originalPrice) elements.originalPrice.innerText = `₹${currentVariant.originalPrice}`;

        const discount = Math.round((1 - currentVariant.price / currentVariant.originalPrice) * 100);
        if (elements.discountBadge) elements.discountBadge.innerText = `SAVE ${discount}%`;

        if (elements.rating) elements.rating.innerText = product.rating || '4.8';
        if (elements.reviews) elements.reviews.innerText = `(${product.reviews || 0} reviews)`;
        if (elements.description) elements.description.innerText = product.description || '';

        if (elements.stickyPrice) elements.stickyPrice.innerText = `₹${currentVariant.price}`;
        if (elements.stickyOriginal) elements.stickyOriginal.innerText = `₹${currentVariant.originalPrice}`;

        // Breadcrumb
        if (elements.breadcrumbCategory) elements.breadcrumbCategory.innerText = product.category || 'Products';

        // Badges
        if (elements.newBadge) elements.newBadge.classList.toggle('hidden', !product.isNew);
        if (elements.bestSellerBadge) elements.bestSellerBadge.classList.toggle('hidden', !product.isBestSeller);

        updateWishlistUI();
    }

    // 4. Render Weight Selection
    function renderWeights() {
        if (!elements.weightContainer) return;
        elements.weightContainer.innerHTML = variants.map(v => `
            <button 
                class="weight-pill ${v.weight === selectedWeight ? 'active' : ''} px-4 py-2 rounded-lg text-sm font-bold border transition-all ${v.weight === selectedWeight ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300'}"
                data-weight="${v.weight}"
            >
                ${v.weight}
            </button>
        `).join('');

        elements.weightContainer.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedWeight = btn.dataset.weight;
                renderWeights();
                updateUI();
            });
        });
    }

    // 5. Tab Content (MATCHES REACT LOGIC AND FAQ DATA)
    function renderTab(tabName) {
        if (!elements.tabContent) return;

        const tabs = {
            'description': `
                <div class="prose max-w-none text-slate-600 animate-fade-in">
                    <p class="text-lg leading-relaxed mb-6">${product.description || 'Our organic products are sourced directly from certified farms.'}</p>
                    <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <li class="flex items-center gap-3 bg-brand-50/50 p-4 rounded-xl"><i data-lucide="check-circle" class="w-5 h-5 text-brand-600 flex-shrink-0"></i> <span class="font-medium text-slate-700">Organic and chemical-free</span></li>
                        <li class="flex items-center gap-3 bg-brand-50/50 p-4 rounded-xl"><i data-lucide="check-circle" class="w-5 h-5 text-brand-600 flex-shrink-0"></i> <span class="font-medium text-slate-700">Sourced from certified farms</span></li>
                        <li class="flex items-center gap-3 bg-brand-50/50 p-4 rounded-xl"><i data-lucide="check-circle" class="w-5 h-5 text-brand-600 flex-shrink-0"></i> <span class="font-medium text-slate-700">Rich in natural nutrients</span></li>
                        <li class="flex items-center gap-3 bg-brand-50/50 p-4 rounded-xl"><i data-lucide="check-circle" class="w-5 h-5 text-brand-600 flex-shrink-0"></i> <span class="font-medium text-slate-700">Quality tested & approved</span></li>
                    </ul>
                </div>
            `,
            'reviews': `
                <div class="space-y-8 animate-fade-in">
                    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-100">
                        <div>
                            <h3 class="text-2xl font-bold text-slate-900 mb-1">Customer Reviews</h3>
                            <div class="flex items-center gap-2">
                                <div class="flex text-amber-400">
                                    ${Array(5).fill(0).map(() => `<i data-lucide="star" class="w-4 h-4 fill-current"></i>`).join('')}
                                </div>
                                <p class="text-sm text-slate-500 font-medium">${product.reviews || 0} global ratings</p>
                            </div>
                        </div>
                        <button class="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">Write a Review</button>
                    </div>
                    <div class="space-y-6">
                        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                           <div class="flex items-center gap-3 mb-3">
                                <div class="w-10 h-10 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center font-bold">AR</div>
                                <div>
                                    <p class="font-bold text-slate-900 text-sm">Anita Roy</p>
                                    <div class="flex text-amber-400 scale-75 origin-left">
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                    </div>
                                </div>
                            </div>
                            <h4 class="font-bold text-slate-800 mb-2">Excellent Quality!</h4>
                            <p class="text-slate-600 leading-relaxed">"The texture and purity of this product is exactly what I was looking for. Highly recommend to everyone switching to organic."</p>
                            <div class="mt-4 text-slate-400 text-xs font-medium">Verified Purchase • 2 days ago</div>
                        </div>
                         <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                           <div class="flex items-center gap-3 mb-3">
                                <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">JD</div>
                                <div>
                                    <p class="font-bold text-slate-900 text-sm">John Doe</p>
                                    <div class="flex text-amber-400 scale-75 origin-left">
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                                    </div>
                                </div>
                            </div>
                            <h4 class="font-bold text-slate-800 mb-2">Worth the price</h4>
                            <p class="text-slate-600 leading-relaxed">"Slightly expensive but the quality justifies it. Will buy again."</p>
                            <div class="mt-4 text-slate-400 text-xs font-medium">Verified Purchase • 1 week ago</div>
                        </div>
                    </div>
                </div>
            `,
            'faq': `
                <div class="space-y-4 animate-fade-in max-w-3xl">
                    <div class="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-brand-200 transition-colors">
                        <h4 class="font-bold text-slate-900 mb-2 flex items-center gap-2"><i data-lucide="help-circle" class="w-5 h-5 text-brand-500"></i> Is this product 100% natural?</h4>
                        <p class="text-slate-600 leading-relaxed pl-7">Yes, all our products are certified 100% natural and organic, sourced directly from verified organic farms.</p>
                    </div>
                    <div class="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-brand-200 transition-colors">
                        <h4 class="font-bold text-slate-900 mb-2 flex items-center gap-2"><i data-lucide="clock" class="w-5 h-5 text-brand-500"></i> What is the shelf life?</h4>
                        <p class="text-slate-600 leading-relaxed pl-7">The shelf life is typically 6-12 months from the date of packaging. Storage in a cool, dry place is recommended.</p>
                    </div>
                    <div class="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-brand-200 transition-colors">
                        <h4 class="font-bold text-slate-900 mb-2 flex items-center gap-2"><i data-lucide="package" class="w-5 h-5 text-brand-500"></i> How should I store this?</h4>
                        <p class="text-slate-600 leading-relaxed pl-7">Keep it in an airtight container, away from direct sunlight and moisture to maintain freshness.</p>
                    </div>
                </div>
            `
        };

        elements.tabContent.innerHTML = tabs[tabName] || '';
        if (window.lucide) window.lucide.createIcons();
    }

    // 6. Action Handlers
    function updateWishlistUI() {
        if (!elements.favBtn) return;
        const icon = elements.favBtn.querySelector('i');
        const isIn = WishlistManager.isInWishlist(product.id);
        if (isIn) {
            icon.classList.add('fill-red-500', 'text-red-500');
            elements.favBtn.classList.add('bg-red-50', 'border-red-200');
        } else {
            icon.classList.remove('fill-red-500', 'text-red-500');
            elements.favBtn.classList.remove('bg-red-50', 'border-red-200');
        }
    }

    function handleAddToCart() {
        const currentVariant = variants.find(v => v.weight === selectedWeight);
        const item = {
            ...product,
            price: currentVariant.price,
            weight: currentVariant.weight
        };
        CartManager.addToCart(item, quantity, currentVariant.weight);
        if (window.showToast) window.showToast(`Added ${quantity} x ${currentVariant.weight} to bag!`);
    }

    // 7. Initialize
    if (loadingEl) loadingEl.classList.add('hidden');
    if (contentEl) contentEl.classList.remove('hidden');

    updateUI();
    renderWeights();
    renderTab('description');

    // Attach Listeners
    document.getElementById('qty-minus')?.addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        if (elements.qtyValue) elements.qtyValue.innerText = quantity;
    });
    document.getElementById('qty-plus')?.addEventListener('click', () => {
        quantity++;
        if (elements.qtyValue) elements.qtyValue.innerText = quantity;
    });

    document.getElementById('add-to-cart-btn')?.addEventListener('click', handleAddToCart);
    document.getElementById('sticky-add-btn')?.addEventListener('click', handleAddToCart);

    elements.favBtn?.addEventListener('click', () => {
        WishlistManager.toggleWishlist(product);
        updateWishlistUI();
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active', 'text-brand-600', 'border-b-2', 'border-brand-600'));
            // Add simplistic active class management, can be enhanced
            btn.classList.add('active');
            renderTab(btn.dataset.tab);
        });
    });

    // Share Button
    document.getElementById('share-btn')?.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: product.name,
                text: product.description,
                url: window.location.href
            });
        } else {
            // Fallback: Copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            if (window.showToast) window.showToast('Link copied to clipboard!');
        }
    });

    // Related Products (Matches React logic)
    const relatedContainer = document.getElementById('related-products');
    if (relatedContainer) {
        const related = allProducts
            .filter(p => p.category === product.category && p.id != product.id)
            .slice(0, 4);

        if (related.length > 0) {
            relatedContainer.innerHTML = related.map(renderProductCard).join('');
        } else {
            relatedContainer.innerHTML = `<p class="col-span-full text-slate-400 italic py-10 text-center">No related products found yet.</p>`;
        }
    }

    // Sticky Bar Scroll
    const stickyBar = document.getElementById('sticky-bar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500 && window.innerWidth < 1024) {
            stickyBar?.classList.remove('translate-y-full');
        } else {
            stickyBar?.classList.add('translate-y-full');
        }
    });

    // Make functions available globally for HTML onclick attributes
    window.handleAddToCart = handleAddToCart;
    window.updateWishlistUI = updateWishlistUI;
    
    // Ensure common functions are available
    window.addToCart = (id, quantity = 1, weight = null) => {
        const currentVariant = variants.find(v => v.weight === selectedWeight) || variants[0];
        const item = {
            ...product,
            price: currentVariant.price,
            weight: currentVariant.weight
        };
        CartManager.addToCart(item, quantity, currentVariant.weight);
        // Define a fallback toast function if window.showToast is not available
        if (window.showToast) {
            window.showToast(`Added ${quantity} x ${currentVariant.weight} to bag!`);
        } else {
            // Fallback: Use browser alert or create a simple toast
            alert(`Added ${quantity} x ${currentVariant.weight} to bag!`);
        }
    };
    
    window.toggleWishlist = (id) => {
        WishlistManager.toggleWishlist(product);
        updateWishlistUI();
        const isIn = WishlistManager.isInWishlist(product.id);
        // Define a fallback toast function if window.showToast is not available
        if (window.showToast) {
            window.showToast(isIn ? 'Added to wishlist!' : 'Removed from wishlist!');
        } else {
            // Fallback: Use browser alert or create a simple toast
            alert(isIn ? 'Added to wishlist!' : 'Removed from wishlist!');
        }
    };
    
    if (window.lucide) window.lucide.createIcons();
});
