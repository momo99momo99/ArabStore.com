// بيانات المنتجات
const products = [
    // لابتوبات
    {
        id: 11,
        name: "HP 650 G3 ",
        price: 8500,
        category: "laptops",
        image: "assets/01.jpg",
        description: "لابتوب عالي الأداء مع معالج Intel Core i5 لاب بسعر رخيص بس بيقف معاك فى شغل كتييييير 👍برمجه 👍 جرافيك 👍 دراسه اون لاين 👍 اوفيس 👍 ميديا سداد فى اى حاجه  ",
        detailedSpecs: {
            processor: "CORE I5 جيل سابع ",
            ram: "RAM 8GB DDR4 ",
            storage: " SSD 256 GB ssd.m2",
            display: "LED 15.6 INCH FHD ",
            graphics: "VGA INTEL HD 520",
            battery: "ساعتين متواصل",
            weight: "2kg",
            os: "Windows 10 Pro",
            ports: "CAM - HDMI - WIFI - USB 3",
            warranty: "3 شهور",
        }
    },
    {
        id: 1,
        name: " 𝗛𝗽 𝗣𝗿𝗼𝗕𝗼𝗼𝗸 𝟲𝟰𝟬 𝗚𝟮",
        price: 7500,
        category: "laptops",
        image: "assets/02.jpg",
        description: "محتاج لاب توب للشغل المكتبى وبسعر على قد الإيد ده أنسب إختيار ✅افضل لابتوب في فئة البزنس بمعالج 𝗖𝗼𝗿𝗲 𝗶𝟱  مناسب جدًا للشغل المكتبي والدراسة والاستخدام اليومي وبيشتغل بكفاءة وتحمل 🚀! ",
        detailedSpecs: {
            processor: " intel® Core™ i5 - 6300U - up to 3.00 GHz  ",
            ram: "8 ram ddr4",
            storage: "256 GB M.2 SSD",
            display: "14.1″ HD",
            graphics: " Intel® HD Graphics 520",
            battery: "أداء مناسب للاستخدام اليومي",
            weight: "1.2 Kg",
            os: "Windows 11 Pro",
            ports: "Display Port-VGA Port-Lan Port-UsB-AUX Audio",
            warranty: "3 شهور"
        }
    },
    {
        id: 10,
        name: "HP ZBook 15 G5",
        price: 20500,
        category: "laptops",
        image: "assets/03.jpg",
        description: " محتاج لاب يشتغل معاك من غير تهنيج ؟ جرافيك؟ شغل تصميم؟ مونتاج؟ او حتى جيمينج تقيل 🎮 يبقي ده الجهاز المناسب اللى هيكمل معاك سنين! لابتوب عالي الأداء مع معالج خارق Intel Core i7",
        detailedSpecs: {
            processor: "Intel® Core™ i7-8850H – جيل تامن",
            ram: "16 جيجا DDR4",
            storage: " 512 جيجا SSD M.2",
            display: " 15.6 بوصة FHD IPS ",
            graphics: "Nvidia Quadro P1000 - 4 جيجا DDR5 *up to 24 جيجا!",
            battery: "حتى 5  ساعات متواصل",
            weight: "2.1 Kg",
            os: "Windows 11 Pro",
            ports: " كيبورد مضيئة ,USB-C,Type-C,بصمة, Thunderbolt 3، 3.5mm سماعات",
            warranty: "3 شهور"
        }
    },
    {
        id: 2,
        name: " HP Elitebook 745 G6",
        price: 11000,
        category: "laptops",
        image:"assets/04.jpg",
        description: "بمواصافات هندسية للمبرمجين ومصممي الجرافيك والمهندسين ومحبي الالعاب ورجال الأعمال، بهيكل تيتانيوم فضي وتصميم معدني انسابي مع سمك رفيع جداً ووزن خفيف ومريح جداً",
        detailedSpecs: {
            processor: "AMD Ryzen 5 PRO 3500U-يعادل الجيل التاسع",
            ram: "8GB  R4",
            storage: "256GB SSD",
            display: "14' 1920x1080 FHD IPS",
            graphics: "vga-AMD Radeon ™ VEGA 8 2G, Up To 5G",
            battery: "حتى 4 ساعات عمل",
            weight: "1.1 Kg",
            os: "Windows 10 Pro",
            ports: " 2 USB3 + Type-C + LAN + HDMI + MemoryCard Port + HeadPhone Port + بصمة + كيبورد مضيئة",
            warranty: "3 شهور"
        }
    },
    {
        id: 3,
        name: "لابتوب HP Pavilion",
        price: 3200,
        category: "laptops",
        image: "assets/photo-1496181133206-80ce9b88a853.avif",
        description: "لابتوب متوسط بأداء ممتاز للاستخدام اليومي",
        detailedSpecs: {
            processor: "AMD Ryzen 5 5500U",
            ram: "8GB DDR4",
            storage: "256GB SSD + 1TB HDD",
            display: "15.6 بوصة Full HD IPS",
            graphics: "AMD Radeon Graphics",
            battery: "41Wh، حتى 8 ساعات",
            weight: "1.75 Kg",
            os: "Windows 11 Home",
            ports: "USB-A، USB-C، HDMI، SD card",
            warranty: "سنة واحدة"
        }
    },
    
    // إكسسوارات
    {
        id: 4,
        name: "ماوس لاسلكي Logitech",
        price: 150,
        category: "accessories",
        image: "assets/photo-1527864550417-7fd91fc51a46.avif",
        description: "ماوس لاسلكي عالي الدقة",
        detailedSpecs: {
            type: "ماوس لاسلكي",
            connectivity: "Bluetooth + USB Receiver",
            dpi: "1000-4000 DPI قابل للتعديل",
            battery: "بطارية AA، تدوم 18 شهر",
            compatibility: "Windows، Mac، ChromeOS",
            features: "مقاوم للماء والغبار",
            color: "أسود",
            weight: "99 جرام",
            warranty: "سنتان"
        }
    },
    {
        id: 12,
        name: "كاميرا ويب عالية الدقة",
        price: 280,
        category: "accessories",
        image: "assets/photo-1587825140708-dfaf72ae4b04.avif",
        description: "كاميرا ويب عالية الدقة",
        detailedSpecs: {
            type: "كاميرا ويب",
            connectivity: " USB Receiver",
            dpi: "100 بيكسل",
            battery: "بطارية AA، تدوم 18 شهر",
            compatibility: "Windows، Mac، ChromeOS",
            features: "مقاومة للماء والغبار",
            color: "أسود",
            weight: "230 جرام",
            warranty: "سنتان"
        }
    },
    {
        id: 5,
        name: "كيبورد ميكانيكي",
        price: 320,
        category: "accessories",
        image: "assets/photo-1541140532154-b024d705b90a.avif",
        description: "كيبورد ميكانيكي بإضاءة RGB",
        detailedSpecs: {
            type: "كيبورد ميكانيكي",
            switches: "Cherry MX Blue",
            layout: "تخطيط عربي/إنجليزي",
            backlight: "RGB بـ 16.8 مليون لون",
            connectivity: "USB-C مع كابل منفصل",
            keycaps: "Double-shot PBT",
            features: "Anti-ghosting، N-Key Rollover",
            software: "برنامج تخصيص متقدم",
            warranty: "3 سنوات"
        }
    },
    {
        id: 6,
        name: "سماعات JBL متميزة",
        price: 280,
        category: "accessories",
        image: "assets/jbl.jpg",
        description: "سماعات لاسلكية بجودة صوت عالية",
        detailedSpecs: {
            type: "سماعات استيريو بصوت محيطي للكمبيوتر واللاب توب والموبايل ",
            connectivity: "Bluetooth 5.0 + 3.5mm + USB",
            battery: "10 ساعة تشغيل",
            charging: "USB-C، شحن سريع",
            features: "إلغاء الضوضاء النشط",
            drivers: "40mm Dynamic Drivers",
            frequency: "20Hz - 20kHz",
            microphone: "بدون مايك خارجي",
            warranty: "سنتان"
        }
    },
    
    // قطع غيار
    {
        id: 7,
        name: "ذاكرة RAM 16GB",
        price: 450,
        category: "parts",
        image: "assets/rem.avif",
        description: "ذاكرة عشوائية DDR4 بسرعة 3200MHz",
        detailedSpecs: {
            type: "DDR4 SODIMM",
            capacity: "16GB (1x16GB)",
            speed: "3200MHz (PC4-25600)",
            voltage: "1.2V",
            latency: "CL22",
            compatibility: "معظم لابتوبات DDR4",
            features: "غير ECC، Unbuffered",
            brand: "Kingston FURY",
            warranty: "مدى الحياة المحدود"
        }
    },
    {
        id: 8,
        name: "قرص SSD 1TB",
        price: 580,
        category: "parts",
        image: "assets/ssd.png",
        description: "قرص صلب SSD بسعة 1 تيرابايت",
        detailedSpecs: {
            type: "M.2 NVMe SSD",
            capacity: "1TB (1000GB)",
            interface: "PCIe 3.0 x4",
            readSpeed: "3500 MB/s",
            writeSpeed: "3000 MB/s",
            formFactor: "2280 (22x80mm)",
            controller: "Phison E12",
            nand: "3D TLC NAND",
            warranty: "5 سنوات"
        }
    },
    {
        id: 9,
        name: "شاحن لابتوب عالمي",
        price: 120,
        category: "parts",
        image: "assets/Capture.PNG",
        description: "شاحن متوافق مع معظم أجهزة اللابتوب",
        detailedSpecs: {
            type: "شاحن عالمي",
            power: "65W",
            input: "100-240V AC 50/60Hz",
            output: "15V-20V DC قابل للتعديل",
            connectors: "8 أطراف مختلفة",
            cable: "1.5 متر",
            protection: "حماية من الجهد الزائد",
            compatibility: "HP، Dell، Acer، Asus وأكثر",
            warranty: "سنة واحدة"
        }
    }
];

// عربة التسوق
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// عناصر DOM
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const cartModal = document.getElementById('cart-modal');
const cartLink = document.querySelector('.cart-link');
const closeModal = document.querySelector('.close');
const productsGrid = document.getElementById('products-grid');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');
const categoryTabs = document.querySelectorAll('.tab-button');

// تهيئة الموقع
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    setupEventListeners();
    displayProducts('all');
    updateCartUI();
    animateOnScroll();
}

// تغيير صورة الـ hero تلقائياً كل 5 ثواني
document.addEventListener('DOMContentLoaded', function() {
    const heroImages = [
        'assets/1.jpg',
        'assets/2.jpeg',
        'assets/3.jpeg',
        'assets/4.jpeg',
        'assets/6.jpeg',
        'assets/7.jpg',
        'assets/Logo.png',
    ];
    const heroImgElement = document.getElementById('hero-image');
    let currentIndex = 0;

    function changeHeroImage() {
        currentIndex = (currentIndex + 1) % heroImages.length;
        heroImgElement.src = heroImages[currentIndex];
    }

    if (heroImgElement) {
        setInterval(changeHeroImage, 5000);
    }
});

function setupEventListeners() {
    // Navigation
    hamburger.addEventListener('click', toggleMobileMenu);
    
    // Category tabs
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            switchCategory(this, category);
        });
    });
    
    // Cart modal
    cartLink.addEventListener('click', openCartModal);
    closeModal.addEventListener('click', closeCartModal);
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            closeCartModal();
        }
    });
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', handleContactForm);
    
    // Smooth scrolling for navigation
    document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if (navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

function switchCategory(clickedTab, category) {
    // Remove active class from all tabs
    categoryTabs.forEach(tab => tab.classList.remove('active'));
    // Add active class to clicked tab
    clickedTab.classList.add('active');
    // Display products for selected category
    displayProducts(category);
}

function displayProducts(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    productsGrid.innerHTML = '';
    
    filteredProducts.forEach((product, index) => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
        
        // Add animation delay
        setTimeout(() => {
            productCard.classList.add('fade-in-up');
        }, index * 100);
    });
}

function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <h3>${product.name}</h3>
        <p class="product-price">${product.price} جنيه</p>
        <p style="color: #ccc; font-size: 0.9rem; margin-bottom: 1rem;">${product.description}</p>
        <div class="product-buttons">
            <button class="details-btn" onclick="showProductDetails(${product.id})">
                <i class="fas fa-info-circle"></i> تفاصيل المنتج
            </button>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> إضافة للسلة
            </button>
        </div>
    `;
    return productCard;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    saveCartToStorage();
    showNotification('تم إضافة المنتج إلى السلة!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
        saveCartToStorage();
    }
}

function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #ccc; padding: 2rem;">السلة فارغة</p>';
    } else {
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartItems.appendChild(cartItem);
        });
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>${item.price} جنيه</p>
            <div class="quantity-controls">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i> حذف
            </button>
        </div>
    `;
    return cartItem;
}

function openCartModal() {
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(45deg, #4CAF50, #66BB6A);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(76, 175, 80, 0.3);
        z-index: 3000;
        font-weight: 500;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    document.querySelectorAll('.product-card, .feature, .about-text, .contact-item').forEach(el => {
        observer.observe(el);
    });
}

// Checkout function
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // إنشاء modal التفاصيل
    const detailsModal = document.createElement('div');
    detailsModal.className = 'modal product-details-modal';
    detailsModal.innerHTML = `
        <div class="modal-content product-details-content">
            <div class="modal-header">
                <h2>تفاصيل المنتج</h2>
                <span class="close-details" onclick="closeProductDetails()">&times;</span>
            </div>
            <div class="product-details-body">
                <div class="product-details-left">
                    <img src="${product.image}" alt="${product.name}" class="details-image">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p class="details-price">${product.price} جنيه</p>
                        <p class="details-description">${product.description}</p>
                        <button class="add-to-cart-details" onclick="addToCart(${product.id}); closeProductDetails();">
                            <i class="fas fa-cart-plus"></i> إضافة للسلة
                        </button>
                    </div>
                </div>
                <div class="product-details-right">
                    <h4>المواصفات التفصيلية</h4>
                    <div class="specs-list">
                        ${generateSpecsList(product.detailedSpecs)}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(detailsModal);
    detailsModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function generateSpecsList(specs) {
    return Object.entries(specs).map(([key, value]) => {
        const arabicLabels = {
            processor: 'المعالج',
            ram: 'الذاكرة العشوائية',
            storage: 'التخزين',
            display: 'الشاشة',
            graphics: 'كرت الرسوميات',
            battery: 'البطارية',
            weight: 'الوزن',
            os: 'نظام التشغيل',
            ports: 'المنافذ',
            warranty: 'الضمان',
            type: 'النوع',
            connectivity: 'التوصيل',
            dpi: 'دقة المؤشر',
            compatibility: 'التوافق',
            features: 'المميزات',
            color: 'اللون',
            switches: 'نوع المفاتيح',
            layout: 'التخطيط',
            backlight: 'الإضاءة الخلفية',
            keycaps: 'أغطية المفاتيح',
            software: 'البرنامج',
            drivers: 'السماعات',
            frequency: 'النطاق الترددي',
            microphone: 'المايكروفون',
            charging: 'الشحن',
            capacity: 'السعة',
            speed: 'السرعة',
            voltage: 'الجهد',
            latency: 'زمن الاستجابة',
            brand: 'العلامة التجارية',
            interface: 'الواجهة',
            readSpeed: 'سرعة القراءة',
            writeSpeed: 'سرعة الكتابة',
            formFactor: 'الحجم',
            controller: 'المتحكم',
            nand: 'نوع الذاكرة',
            power: 'القدرة',
            input: 'الدخل',
            output: 'الخرج',
            connectors: 'الموصلات',
            cable: 'الكابل',
            protection: 'الحماية'
        };
        
        const label = arabicLabels[key] || key;
        return `
            <div class="spec-item">
                <span class="spec-label">${label}:</span>
                <span class="spec-value">${value}</span>
            </div>
        `;
    }).join('');
}

function closeProductDetails() {
    const modal = document.querySelector('.product-details-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    }
}

function checkout() {
    if (cart.length === 0) {
        showNotification('السلة فارغة! أضف منتجات للمتابعة.');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `السلام عليكم، أريد طلب المنتجات التالية:\n\n` +
        cart.map(item => `• ${item.name} - الكمية: ${item.quantity} - السعر: ${item.price * item.quantity} جنيه`).join('\n') +
        `\n\nالمجموع الكلي: ${total.toLocaleString()} جنيه`;
    
    const whatsappUrl = `https://wa.me/201118328190?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Add checkout event listener
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;
document.head.appendChild(style);