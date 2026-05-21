// Hero Image Swapper Function
function changeHeroImage(btn, newSrc) {
    // Update main image
    const mainImg = document.getElementById('main-hero-img');
    mainImg.style.opacity = 0;
    
    setTimeout(() => {
        mainImg.src = newSrc;
        mainImg.style.opacity = 1;
    }, 300);

    // Update active state on thumbnails
    document.querySelectorAll('.thumbnail-img').forEach(img => {
        img.classList.remove('active');
        img.classList.replace('opacity-100', 'opacity-60');
    });
    const selectedImg = btn.querySelector('.thumbnail-img');
    selectedImg.classList.add('active');
    selectedImg.classList.replace('opacity-60', 'opacity-100');
}

// Generate Shop Products (12 items)
const products = [
    { id: 1, name: "Aqua Terra 150M", brand: "Omega", style: "Professional", price: "$5,500", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDCJ7Bjd3v8DuxwmptBnsMYcOxbkeYMljtzQ&s" },
    { id: 2, name: "G-Shock Mudmaster", brand: "Casio", style: "Casual", price: "$350", img: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?q=80&w=600&auto=format&fit=crop" },
    { id: 3, name: "Submariner Date", brand: "Rolex", style: "Luxury", price: "$10,250", img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600&auto=format&fit=crop" },
    { id: 4, name: "Carrera Calibre", brand: "Tag Heuer", style: "Professional", price: "$4,200", img: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?q=80&w=600&auto=format&fit=crop" },
    { id: 5, name: "Classic Fusion", brand: "Hublot", style: "Luxury", price: "$8,500", img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=600&auto=format&fit=crop" },
    { id: 6, name: "Weekender Chrono", brand: "Timex", style: "Casual", price: "$120", img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=600&auto=format&fit=crop" },
    { id: 7, name: "Nautilus 5711", brand: "Patek Philippe", style: "Luxury", price: "$35,000", img: "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=600&auto=format&fit=crop" },
    { id: 8, name: "Seamaster Diver", brand: "Omega", style: "Professional", price: "$5,200", img: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw96b986ec/images/Titan/Catalog/1805QM04_1.jpg?sw=600&sh=600" },
    { id: 9, name: "F-91W Digital", brand: "Casio", style: "Casual", price: "$25", img: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?q=80&w=600&auto=format&fit=crop" },
    { id: 10, name: "Royal Oak", brand: "Audemars Piguet", style: "Luxury", price: "$28,000", img: "https://www.fossil.com/on/demandware.static/-/Library-Sites-FossilSharedLibrary/default/dw294e3664/2025/HO25/set_10272025_global_holiday_lp/watches/Watches_LP_carousel_Style_Mens_classic.jpg" },
    { id: 11, name: "Presage Cocktail", brand: "Seiko", style: "Professional", price: "$450", img: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?q=80&w=600&auto=format&fit=crop" },
    { id: 12, name: "Eco-Drive Promaster", brand: "Citizen", style: "Casual", price: "$295", img: "https://i5.walmartimages.com/seo/Poedagar-Men-Watch-Luxury-Business-Quartz-Watches-Stainless-Stain-Strap-Sport-Chronograph-Men-39-s-Wristwatch-Waterproof-Luminous-Quartz-Wristwatches_7b31bf36-11cf-4c68-8dfd-e630bc9a93f6.284ee349d31df69a9da1c2d294e2aade.jpeg" }
];

const sliderContainer = document.getElementById('product-slider');

products.forEach(product => {
    const card = document.createElement('div');
    card.className = "snap-start shrink-0 w-72 md:w-80 glass rounded-2xl overflow-hidden group flex flex-col";
    
    let badgeColor = product.style === 'Luxury' ? 'bg-gradient-brand' : 
                     product.style === 'Professional' ? 'bg-gray-700' : 'bg-accent text-dark';

    card.innerHTML = `
        <div class="h-64 overflow-hidden relative">
            <img src="${product.img}" alt="${product.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
            <span class="absolute top-4 right-4 ${badgeColor} text-xs font-bold px-3 py-1 rounded-full text-white">${product.style}</span>
        </div>
        <div class="p-6 flex-1 flex flex-col">
            <p class="text-accent text-xs font-bold tracking-widest uppercase mb-1">${product.brand}</p>
            <h3 class="font-heading text-xl font-bold mb-2">${product.name}</h3>
            <p class="text-gray-400 text-sm mb-4 line-clamp-2">A perfect blend of function and style tailored for the ${product.style.toLowerCase()} lifestyle.</p>
            <div class="mt-auto flex justify-between items-center">
                <span class="text-xl font-bold">${product.price}</span>
                <button class="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-brand transition-colors flex items-center justify-center">
                    <i class="fas fa-shopping-cart text-sm"></i>
                </button>
            </div>
        </div>
    `;
    sliderContainer.appendChild(card);
});

// Slider Navigation
const slider = document.getElementById('product-slider');
const nextBtn = document.getElementById('slider-next');
const prevBtn = document.getElementById('slider-prev');

nextBtn.addEventListener('click', () => {
    slider.scrollBy({ left: 320, behavior: 'smooth' });
});
prevBtn.addEventListener('click', () => {
    slider.scrollBy({ left: -320, behavior: 'smooth' });
});

// Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Intersection Observer for Fade-in Animations
const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => observer.observe(el));

// Custom Cursor Logic
const cursor = document.getElementById('custom-cursor');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effect to clickable elements
    const clickables = document.querySelectorAll('a, button, input, textarea, .thumbnail-btn, .group');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// Parallax Scrolling Logic
const parallaxElements = document.querySelectorAll('[data-parallax]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxElements.forEach(el => {
        const speed = el.getAttribute('data-parallax');
        el.style.transform = `translateY(${scrollY * speed}px)`;
    });
});
