// static-site/js/index.js
import { products, categories, combos } from './data.js';
import { renderProductCard } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render Hero Carousel
    const slides = [
        {
            image: "img/img1.jpg",
            title: "Pure & Organic Groceries",
            desc: "From our farms directly to your kitchen. Experience the difference of 100% natural products."
        },
        {
            image: "img/img2.jpg",
            title: "Cold Pressed Oils",
            desc: "Traditional extraction methods for maximum nutrition and authentic taste."
        },
        {
            image: "img/img3.jpg",
            title: "Natural Immunity Boosters",
            desc: "Build your health with our range of herbs, honey, and spice infusions."
        }
    ];

    const carouselEl = document.getElementById('hero-carousel');
    if (carouselEl) {
        carouselEl.innerHTML = slides.map((s, i) => `
            <div class="carousel-slide ${i === 0 ? 'active' : ''}" style="background-image: url('${s.image}'); background-size: cover; background-position: center;">
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center text-center p-4">
                    <div class="max-w-3xl px-4">
                        <h1 class="text-4xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl animate-fade-in">${s.title}</h1>
                        <p class="text-lg md:text-xl text-brand-50 mb-8 max-w-2xl mx-auto opacity-90">${s.desc}</p>
                        <a href="shop.html" class="inline-block bg-brand-600 text-white px-10 py-4 rounded-full font-bold hover:bg-brand-700 transition-all shadow-xl hover:shadow-brand-500/40 active:scale-95">Shop Now</a>
                    </div>
                </div>
            </div>
        `).join('') + `
            <!-- Navigation Arrows -->
            <button class="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all">
                <i data-lucide="chevron-left" class="w-6 h-6"></i>
            </button>
            <button class="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-all">
                <i data-lucide="chevron-right" class="w-6 h-6"></i>
            </button>
            <!-- Indicators -->
            <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                ${slides.map((_, i) => `<button class="carousel-dot w-3 h-3 rounded-full bg-white/30 hover:bg-white transition-all ${i === 0 ? 'bg-white w-8' : ''}" data-index="${i}"></button>`).join('')}
            </div>
        `;

        let currentSlide = 0;
        const els = carouselEl.querySelectorAll('.carousel-slide');
        const dots = carouselEl.querySelectorAll('.carousel-dot');

        const goToSlide = (index) => {
            els[currentSlide].classList.remove('active');
            dots[currentSlide].classList.replace('bg-white', 'bg-white/30');
            dots[currentSlide].classList.remove('w-8');

            currentSlide = index;

            els[currentSlide].classList.add('active');
            dots[currentSlide].classList.replace('bg-white/30', 'bg-white');
            dots[currentSlide].classList.add('w-8');
        };

        // Auto slide
        setInterval(() => {
            goToSlide((currentSlide + 1) % els.length);
        }, 6000);

        // Dot navigation
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.dataset.index);
                goToSlide(idx);
            });
        });

        // Arrow navigation
        const prevButton = document.querySelector('.carousel-slide .arrow-left') || document.querySelector('[data-lucide="chevron-left"]')?.closest('button');
        const nextButton = document.querySelector('.carousel-slide .arrow-right') || document.querySelector('[data-lucide="chevron-right"]')?.closest('button');
        
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                const prevIndex = currentSlide === 0 ? els.length - 1 : currentSlide - 1;
                goToSlide(prevIndex);
            });
        }
        
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                const nextIndex = (currentSlide + 1) % els.length;
                goToSlide(nextIndex);
            });
        }
    }

    // 2. Render Categories
    const catContainer = document.getElementById('categories-container');
    if (catContainer) {
        catContainer.innerHTML = categories.map(cat => `
            <div class="min-w-[140px] snap-center">
                <a href="shop.html?category=${cat.id}" class="group block text-center">
                    <div class="aspect-square rounded-full overflow-hidden mb-4 border-4 border-slate-50 group-hover:border-brand-100 transition-all duration-300 relative">
                        <div class="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10"></div>
                        <img src="${cat.image}" alt="${cat.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    </div>
                    <h3 class="font-bold text-slate-700 group-hover:text-brand-600 transition-colors uppercase text-sm tracking-wide">${cat.name}</h3>
                </a>
            </div>
        `).join('');
    }

    // 3. Render Videos
    const videos = [
        { id: 1, title: "From Seed to Oil", image: "img/img4.jpg" },
        { id: 2, title: "Traditional Farming", image: "img/img5.jpg" },
        { id: 3, title: "Our Quality Process", image: "img/img6.jpg" },
        { id: 4, title: "Customer Stories", image: "img/img7.jpg" },
    ];
    const videosContainer = document.getElementById('videos-container');
    if (videosContainer) {
        videosContainer.innerHTML = videos.map(v => `
            <div class="min-w-[300px] md:min-w-[400px] snap-center relative group cursor-pointer rounded-2xl overflow-hidden aspect-video shadow-lg video-item" data-title="${v.title}" data-image="${v.image}">
                <img src="${v.image}" alt="${v.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div class="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i data-lucide="play" class="text-white fill-white ml-1 w-8 h-8"></i>
                    </div>
                </div>
                <div class="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 class="text-white font-bold text-lg">${v.title}</h3>
                </div>
            </div>
        `).join('');
        
        // Add click event listeners to video items
        document.querySelectorAll('.video-item').forEach(item => {
            item.addEventListener('click', () => {
                const videoData = {
                    title: item.dataset.title,
                    image: item.dataset.image
                };
                window.openVideo(videoData);
            });
        });
    }

    // Add functionality to Shop by Videos carousel buttons
    const videoPrevBtn = document.querySelector('section:has(#videos-container) .flex.gap-2 button:first-child');
    const videoNextBtn = document.querySelector('section:has(#videos-container) .flex.gap-2 button:last-child');
    
    if (videoPrevBtn && videoNextBtn) {
        videoPrevBtn.addEventListener('click', () => {
            document.getElementById('videos-container').scrollBy({
                left: -300,
                behavior: 'smooth'
            });
        });
        
        videoNextBtn.addEventListener('click', () => {
            document.getElementById('videos-container').scrollBy({
                left: 300,
                behavior: 'smooth'
            });
        });
    }

    // 4. Render New Arrivals
    const arrivalsContainer = document.getElementById('new-arrivals-container');
    if (arrivalsContainer) {
        const newProducts = products.slice(0, 4);
        arrivalsContainer.innerHTML = newProducts.map(renderProductCard).join('');
    }

    // 5. Render Testimonials
    const testimonials = [
        { name: 'Priya S.', role: 'Health Coach', text: 'Exceptional quality! The cold-pressed oils are a game changer for my kitchen.', img: 'https://i.pravatar.cc/150?u=priya' },
        { name: 'Rajesh K.', role: 'Fitness Trainer', text: 'Highly recommend their millets and honey. Absolute purity guaranteed.', img: 'https://i.pravatar.cc/150?u=rajesh' },
        { name: 'Anita D.', role: 'Home Chef', text: 'The spices are so aromatic. My recipes have never tasted better!', img: 'https://i.pravatar.cc/150?u=anita' }
    ];
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
        testimonialsContainer.innerHTML = testimonials.map(t => `
            <div class="snap-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                <div class="flex items-center gap-4 mb-4">
                    <img src="${t.img}" alt="${t.name}" class="w-12 h-12 rounded-full border-2 border-brand-100 group-hover:border-brand-500 transition-colors">
                    <div>
                        <p class="font-bold text-slate-900 text-sm">${t.name}</p>
                        <p class="text-xs text-brand-600 font-medium">${t.role}</p>
                    </div>
                </div>
                <p class="text-slate-600 text-sm leading-relaxed italic mb-4">"${t.text}"</p>
                <div class="flex text-amber-400 text-xs">
                    <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                    <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                    <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                    <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                    <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                </div>
            </div>
        `).join('');
    }

    // 6. Render Combos
    const combosContainer = document.getElementById('combos-container');
    if (combosContainer) {
        combosContainer.innerHTML = combos.map(combo => `
            <div class="min-w-[85vw] md:min-w-0 snap-center bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all flex flex-col md:flex-row hover:shadow-2xl hover:bg-white/15">
                <div class="md:w-2/5 relative h-48 md:h-auto overflow-hidden">
                    <img src="${combo.image}" alt="${combo.name}" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-black/20 md:hidden"></div>
                </div>
                <div class="p-6 md:p-8 md:w-3/5 flex flex-col bg-brand-900/40">
                    <div class="mb-4">
                        <h3 class="text-xl md:text-2xl font-bold text-white mb-2">${combo.name}</h3>
                        <p class="text-brand-100 text-sm md:text-base">${combo.description}</p>
                    </div>
                    <ul class="space-y-2 mb-6">
                        ${combo.items.map(i => `<li class="flex items-center gap-2 text-brand-50 text-sm"><div class="w-1.5 h-1.5 bg-brand-400 rounded-full"></div>${i}</li>`).join('')}
                    </ul>
                    <div class="mt-auto flex items-center justify-between">
                        <div>
                            <span class="text-brand-300 text-sm line-through block">₹${combo.originalPrice}</span>
                            <span class="text-2xl font-bold text-white">₹${combo.price}</span>
                        </div>
                        <button onclick="window.location.href='product.html?id=${combo.id}'" class="bg-white text-brand-900 px-6 py-2 rounded-full font-bold hover:bg-brand-50 transition-colors shadow-lg">View Deal</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Video Modal Logic
    const videoModal = document.getElementById('video-modal');
    const closeVideo = document.getElementById('close-video');
    let currentVideo = null;

    window.openVideo = (videoObj) => {
        if (videoModal) {
            // Create video element with image as background
            const videoContent = `
                <div class="w-full h-full flex flex-col items-center justify-center bg-black text-white p-8 text-center">
                    <div class="mb-6">
                        <img src="${videoObj.image}" alt="${videoObj.title}" class="max-h-96 object-contain mx-auto">
                    </div>
                    <h3 class="text-2xl font-bold mb-4">${videoObj.title}</h3>
                    <p class="text-lg text-brand-200 mb-8">Video Preview - This would be a real video in a production environment</p>
                    <div class="text-center text-sm text-brand-300">
                        <p>Video functionality would be implemented with actual video files</p>
                        <p class="mt-2">(Currently showing image placeholder)</p>
                    </div>
                </div>
            `;
            
            videoModal.innerHTML = `
                <div class="relative w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                    <button id="close-video" class="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all">
                        <i data-lucide="x" class="w-6 h-6"></i>
                    </button>
                    ${videoContent}
                </div>
            `;
            
            videoModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Reinitialize close button event
            const newCloseBtn = document.getElementById('close-video');
            if (newCloseBtn) {
                newCloseBtn.addEventListener('click', () => {
                    videoModal.classList.add('hidden');
                    document.body.style.overflow = '';
                });
            }
            
            // Reinitialize lucide icons
            if (window.lucide) window.lucide.createIcons();
        }
    };

    if (closeVideo) {
        closeVideo.addEventListener('click', () => {
            videoModal.classList.add('hidden');
            document.body.style.overflow = '';
        });
    }

    if (videoModal) {
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    }

    // Re-initialize icons for dynamic content
    if (window.lucide) window.lucide.createIcons();
});
