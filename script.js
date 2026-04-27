// ==========================================
// CARAMELIS CAFE - JAVASCRIPT
// Interactive features and functionality
// ==========================================

// ==========================================
// CONFIGURATION - Opening Hours
// ==========================================
const OPENING_HOURS = {
    weekday: { open: '10:00', close: '23:00' },
    weekend: { open: '10:00', close: '00:00' }
};

// ==========================================
// TRANSLATIONS OBJECT
// ==========================================
const translations = {
    en: {
        // Navigation
        'nav-home': 'Home',
        'nav-about': 'About Us',
        'nav-services': 'Services',
        'nav-gallery': 'Gallery',
        'nav-contact': 'Contact',
        
        // Hero Section
        'tagline': 'Sweet moments, pink vibes, soufflé magic',
        'order-wolt': 'Order on Wolt',
        'view-menu': 'View Menu',
        'about-us-btn': 'About Us',
        'what-we-offer-btn': 'What We Offer',
        'get-directions': 'Get Directions',
        
        // Photo Stripe
        'pistachio-souffle': 'Pistachio Soufflé',
        'nutella-lover': 'Nutella Lover',
        'exotic-souffle': 'Exotic Soufflé',
        'ruby-latte': 'Ruby Latte',
        'salty-caramello': 'Salty Caramello',
        'caramelis-souffle': 'Caramelis Soufflé',
        
        // About Section
        'about-title': 'About Caramelis',
        'about-p1': 'Welcome to Caramelis Cafe, a women-owned specialty café in the heart of Timișoara. We\'ve created a cozy, trendy space where pink aesthetics meet premium quality.',
        'about-p2': 'Famous for our signature Japanese soufflé pancakes and specialty drinks, every visit is an experience worth sharing. Our Instagram-worthy ambiance and delicious creations make us a favorite destination for university students, tourists, and groups looking for sweet moments.',
        'about-p3': 'From late-evening hangouts to special celebrations, Caramelis is your go-to place for memorable experiences and exceptional desserts.',
        
        // Services Section
        'services-title': 'What We Offer',
        'service-pancakes': 'Japanese Soufflé Pancakes',
        'service-pancakes-desc': 'Our signature fluffy, cloud-like pancakes made fresh to order. A true Japanese delicacy.',
        'service-student': 'Student-Friendly Space',
        'service-student-desc': 'Free WiFi, cozy corners, and a quiet atmosphere perfect for studying or working on projects.',
        'service-pets': 'Pet-Friendly Café',
        'service-pets-desc': 'Bring your furry friends! We welcome well-behaved dogs and provide a comfortable space for everyone.',
        'service-cocktails': 'Specialty Drinks & Bar',
        'service-cocktails-desc': 'From Ruby Lattes to Pistachio Frappes, explore our unique drink menu and bar selection.',
        'service-instagram': 'Instagram-Worthy Vibes',
        'service-instagram-desc': 'Pink aesthetic decor designed for the perfect photo. Every corner is picture-perfect!',
        'service-events': 'Events & Celebrations',
        'service-events-desc': 'Host birthdays, parties, or special occasions. Custom desserts and memorable experiences.',
        
        // Gallery Section
        'gallery-title': 'Our Vibe',
        
        // Contact Section
        'contact-title': 'Visit Us',
        'address-title': 'Address',
        'address': 'Strada Example 123, Timișoara, Romania',
        'phone-title': 'Phone',
        'follow-title': 'Follow Us',
        'dogs-allowed': 'Dogs Allowed',
        'card-payment': 'Card & NFC',
        'cozy-atmosphere': 'Cozy & Quiet',
        'bar-onsite': 'Bar on Site',
        'student-friendly': 'Student Friendly',
        
        // Footer
        'footer-text': 'All rights reserved. Made with love in Timișoara.',
        
        // Menu Page
        'back-home': 'Back to Home',
        'nav-souffle': 'Soufflé Pancakes',
        'nav-crepes': 'Crepes',
        'nav-drinks': 'Drinks',
        'popular': 'Popular',
        
        // Menu Categories
        'category-souffle': 'Soufflé Pancakes',
        'category-crepes': 'Classic Crepes',
        'category-drinks': 'Coffee, Frappe & Milkshakes',
        'category-lemonade': 'Lemonade & Hot Drinks',
        
        // Menu Items - Soufflé
        'item-berry-berry': 'Berry Berry',
        'item-berry-berry-desc': 'Soufflé pancake with forest fruit sauce, whipped cream, fruits',
        'item-berry-berry-desc-ro': 'Clătită Soufflé, sos fructe de pădure, frișcă, fructe',
        
        'item-nutella-lover': 'Nutella Lover',
        'item-nutella-lover-desc': 'Soufflé with Nutella sauce, whipped cream, strawberries',
        'item-nutella-lover-desc-ro': 'Clătită Soufflé, sos Nutella, frișcă, căpșuni',
        
        'item-caramelis': 'Caramelis',
        'item-caramelis-desc': 'Soufflé with caramel sauce, whipped cream, biscuit crumble, bananas',
        'item-caramelis-desc-ro': 'Clătită Soufflé, sos caramel, frișcă, crumble de biscuiți, banane',
        
        'item-pistachio': 'Pistachio',
        'item-pistachio-desc': 'Soufflé with pistachio sauce, whipped cream, pistachio crumble, raspberries',
        'item-pistachio-desc-ro': 'Clătită Soufflé, sos fistic, frișcă, crumble fistic, zmeură',
        
        'item-oreo': 'Oreo',
        'item-oreo-desc': 'Soufflé with bittersweet chocolate-Oreo sauce, whipped cream, Oreo biscuits',
        'item-oreo-desc-ro': 'Clătită Soufflé, sos ciocolată amăruie cu Oreo, frișcă, biscuiți Oreo',
        
        'item-chocoporto': 'ChocoPorto',
        'item-chocoporto-desc': 'Soufflé with orange sauce, Belgian milk chocolate, whipped cream, walnut crumble, orange',
        'item-chocoporto-desc-ro': 'Clătită Soufflé, sos portocale, sos ciocolată belgiană cu lapte, frișcă, crumble nucă, portocală',
        
        'item-exotic': 'Exotic',
        'item-exotic-desc': 'Soufflé with white Belgian chocolate, fresh fruits, mango topping',
        'item-exotic-desc-ro': 'Clătită Soufflé, ciocolată belgiană albă, fructe proaspete, topping mango',
        
        'item-biscoff': 'Biscoff',
        'item-biscoff-desc': 'Soufflé with Biscoff sauce and crumbles',
        'item-biscoff-desc-ro': 'Soufflé cu sos Biscoff și crumbles',
        
        // Menu Items - Crepes
        'item-dubai-kunefe': 'Dubai Kunefe Crepe',
        'item-dubai-kunefe-desc': 'Crepe filled with kunefe (fidea) and pistachio cream, served with Belgian chocolate and ice cream',
        'item-dubai-kunefe-desc-ro': 'Clătită umplută cu kunefe (fidea) și cremă de fistic, servită cu ciocolată belgiană și înghețată',
        
        'item-fresh-fruits': 'Fresh Fruits Yummy',
        'item-fresh-fruits-desc': 'Crepe filled with Belgian chocolate, topped with fresh fruit pieces',
        'item-fresh-fruits-desc-ro': 'Clătită umplută cu ciocolată belgiană, decorată cu bucăți de fructe proaspete',
        
        'item-banana-sushi': 'Banana Sushi Roll',
        'item-banana-sushi-desc': 'Rolled crepe with banana, served with Belgian chocolate',
        'item-banana-sushi-desc-ro': 'Clătită rulată cu banană, servită cu ciocolată belgiană',
        
        'item-pistachio-banana-sushi': 'Pistachio Banana Sushi Roll',
        'item-pistachio-banana-sushi-desc': 'Rolled crepe with banana, served with pistachio cream',
        'item-pistachio-banana-sushi-desc-ro': 'Clătită rulată cu banană, servită cu cremă de fistic',
        
        // Menu Items - Drinks
        'item-ruby-latte': 'Ruby Latte',
        'item-ruby-latte-decaf': 'Ruby Latte Decaf',
        'item-flavored-latte': 'Flavored Latte',
        'item-pistachio-frappe': 'Pistachio Frappe',
        'item-salty-caramello': 'Salty Caramello Frappe',
        'item-vanilla-frappe': 'Vanilla Frappe',
        'item-mango-milkshake': 'Mango Milkshake',
        'item-strawberry-milkshake': 'Strawberry Milkshake',
        'item-caramello-milkshake': 'Caramello Milkshake',
        'item-bubblegum-milkshake': 'Bubble Gum Milkshake',
        'item-classic-lemonade': 'Limonadă Clasică',
        'item-lavender-lemonade': 'Limonadă Lavandă',
        'item-rose-lemonade': 'Limonadă Trandafir',
        'item-dark-chocolate': 'Ciocolată Neagră',
        'item-hazelnut-chocolate': 'Ciocolată cu Alune',
        'item-mint-chocolate': 'Ciocolată cu Mentă',
        'item-ginger-mint': 'Warm Ginger & Mint Lemonade'
    },
    ro: {
        // Navigation
        'nav-home': 'Acasă',
        'nav-about': 'Despre Noi',
        'nav-services': 'Servicii',
        'nav-gallery': 'Galerie',
        'nav-contact': 'Contact',
        
        // Hero Section
        'tagline': 'Momente dulci, vibră roz, magie soufflé',
        'order-wolt': 'Comandă pe Wolt',
        'view-menu': 'Vezi Meniul',
        'about-us-btn': 'Despre Noi',
        'what-we-offer-btn': 'Ce Oferim',
        'get-directions': 'Cum ajungi',
        
        // Photo Stripe
        'pistachio-souffle': 'Soufflé Fistic',
        'nutella-lover': 'Iubitor de Nutella',
        'exotic-souffle': 'Soufflé Exotic',
        'ruby-latte': 'Ruby Latte',
        'salty-caramello': 'Caramello Sărat',
        'caramelis-souffle': 'Soufflé Caramelis',
        
        // About Section
        'about-title': 'Despre Caramelis',
        'about-p1': 'Bine ai venit la Caramelis Cafe, o cafenea de specialitate deținută de femei în inima Timișoarei. Am creat un spațiu cozy, trendy unde estetica roz întâlnește calitatea premium.',
        'about-p2': 'Faimoși pentru clătitele noastre soufflé japoneze și băuturile speciale, fiecare vizită este o experiență care merită împărtășită. Ambianța noastră Instagram-worthy și creațiile delicioase ne fac destinația preferată pentru studenți, turiști și grupuri în căutare de momente dulci.',
        'about-p3': 'De la ieșiri de seară târziu la celebrări speciale, Caramelis este locul tău pentru experiențe memorabile și deserturi excepționale.',
        
        // Services Section
        'services-title': 'Ce Oferim',
        'service-pancakes': 'Clătite Soufflé Japoneze',
        'service-pancakes-desc': 'Clătitele noastre signature pufoase, ca norii, preparate fresh. O adevărată delicatesă japoneză.',
        'service-student': 'Spațiu Prietenos Studenți',
        'service-student-desc': 'WiFi gratuit, colțuri cozy și atmosferă liniștită perfectă pentru studiu sau proiecte.',
        'service-pets': 'Cafenea Pet-Friendly',
        'service-pets-desc': 'Adu-ți prietenii blănoși! Primim câini bine-crescuți și oferim un spațiu confortabil pentru toți.',
        'service-cocktails': 'Băuturi Speciale & Bar',
        'service-cocktails-desc': 'De la Ruby Latte la Pistachio Frappe, explorează meniul nostru unic de băuturi și selecția bar.',
        'service-instagram': 'Vibe Instagram-Worthy',
        'service-instagram-desc': 'Decor estetic roz conceput pentru fotografia perfectă. Fiecare colț este picture-perfect!',
        'service-events': 'Evenimente & Celebrări',
        'service-events-desc': 'Găzduiește zile de naștere, petreceri sau ocazii speciale. Deserturi personalizate și experiențe memorabile.',
        
        // Gallery Section
        'gallery-title': 'Vibe-ul Nostru',
        
        // Contact Section
        'contact-title': 'Vizitează-ne',
        'address-title': 'Adresă',
        'address': 'Strada Example 123, Timișoara, România',
        'phone-title': 'Telefon',
        'follow-title': 'Urmărește-ne',
        'dogs-allowed': 'Câini Permisi',
        'card-payment': 'Card & NFC',
        'cozy-atmosphere': 'Cozy & Liniștit',
        'bar-onsite': 'Bar pe Loc',
        'student-friendly': 'Prietenos Studenți',
        
        // Footer
        'footer-text': 'Toate drepturile rezervate. Făcut cu dragoste în Timișoara.',
        
        // Menu Page
        'back-home': 'Înapoi Acasă',
        'nav-souffle': 'Clătite Soufflé',
        'nav-crepes': 'Clătite Clasice',
        'nav-drinks': 'Băuturi',
        'popular': 'Popular',
        
        // Menu Categories
        'category-souffle': 'Clătite Soufflé',
        'category-crepes': 'Clătite Clasice',
        'category-drinks': 'Cafea, Frappe & Milkshake-uri',
        'category-lemonade': 'Limonadă & Băuturi Calde',
        
        // Menu Items - Soufflé
        'item-berry-berry': 'Berry Berry',
        'item-berry-berry-desc': 'Clătită Soufflé cu sos fructe de pădure, frișcă, fructe',
        'item-berry-berry-desc-ro': 'Clătită Soufflé, sos fructe de pădure, frișcă, fructe',
        
        'item-nutella-lover': 'Iubitor de Nutella',
        'item-nutella-lover-desc': 'Soufflé cu sos Nutella, frișcă, căpșuni',
        'item-nutella-lover-desc-ro': 'Clătită Soufflé, sos Nutella, frișcă, căpșuni',
        
        'item-caramelis': 'Caramelis',
        'item-caramelis-desc': 'Soufflé cu sos caramel, frișcă, crumble de biscuiți, banane',
        'item-caramelis-desc-ro': 'Clătită Soufflé, sos caramel, frișcă, crumble de biscuiți, banane',
        
        'item-pistachio': 'Fistic',
        'item-pistachio-desc': 'Soufflé cu sos fistic, frișcă, crumble fistic, zmeură',
        'item-pistachio-desc-ro': 'Clătită Soufflé, sos fistic, frișcă, crumble fistic, zmeură',
        
        'item-oreo': 'Oreo',
        'item-oreo-desc': 'Soufflé cu sos ciocolată amăruie cu Oreo, frișcă, biscuiți Oreo',
        'item-oreo-desc-ro': 'Clătită Soufflé, sos ciocolată amăruie cu Oreo, frișcă, biscuiți Oreo',
        
        'item-chocoporto': 'ChocoPorto',
        'item-chocoporto-desc': 'Soufflé cu sos portocale, ciocolată belgiană cu lapte, frișcă, crumble nucă, portocală',
        'item-chocoporto-desc-ro': 'Clătită Soufflé, sos portocale, sos ciocolată belgiană cu lapte, frișcă, crumble nucă, portocală',
        
        'item-exotic': 'Exotic',
        'item-exotic-desc': 'Soufflé cu ciocolată belgiană albă, fructe proaspete, topping mango',
        'item-exotic-desc-ro': 'Clătită Soufflé, ciocolată belgiană albă, fructe proaspete, topping mango',
        
        'item-biscoff': 'Biscoff',
        'item-biscoff-desc': 'Soufflé cu sos Biscoff și crumbles',
        'item-biscoff-desc-ro': 'Soufflé cu sos Biscoff și crumbles',
        
        // Menu Items - Crepes
        'item-dubai-kunefe': 'Dubai Kunefe Crepe',
        'item-dubai-kunefe-desc': 'Clătită umplută cu kunefe (fidea) și cremă de fistic, servită cu ciocolată belgiană și înghețată',
        'item-dubai-kunefe-desc-ro': 'Clătită umplută cu kunefe (fidea) și cremă de fistic, servită cu ciocolată belgiană și înghețată',
        
        'item-fresh-fruits': 'Fresh Fruits Yummy',
        'item-fresh-fruits-desc': 'Clătită umplută cu ciocolată belgiană, decorată cu bucăți de fructe proaspete',
        'item-fresh-fruits-desc-ro': 'Clătită umplută cu ciocolată belgiană, decorată cu bucăți de fructe proaspete',
        
        'item-banana-sushi': 'Banana Sushi Roll',
        'item-banana-sushi-desc': 'Clătită rulată cu banană, servită cu ciocolată belgiană',
        'item-banana-sushi-desc-ro': 'Clătită rulată cu banană, servită cu ciocolată belgiană',
        
        'item-pistachio-banana-sushi': 'Pistachio Banana Sushi Roll',
        'item-pistachio-banana-sushi-desc': 'Clătită rulată cu banană, servită cu cremă de fistic',
        'item-pistachio-banana-sushi-desc-ro': 'Clătită rulată cu banană, servită cu cremă de fistic',
        
        // Menu Items - Drinks
        'item-ruby-latte': 'Ruby Latte',
        'item-ruby-latte-decaf': 'Ruby Latte Decaf',
        'item-flavored-latte': 'Latte cu Arome',
        'item-pistachio-frappe': 'Frappe Fistic',
        'item-salty-caramello': 'Frappe Caramello Sărat',
        'item-vanilla-frappe': 'Frappe Vanilie',
        'item-mango-milkshake': 'Milkshake Mango',
        'item-strawberry-milkshake': 'Milkshake Căpșuni',
        'item-caramello-milkshake': 'Milkshake Caramello',
        'item-bubblegum-milkshake': 'Milkshake Bubble Gum',
        'item-classic-lemonade': 'Limonadă Clasică',
        'item-lavender-lemonade': 'Limonadă Lavandă',
        'item-rose-lemonade': 'Limonadă Trandafir',
        'item-dark-chocolate': 'Ciocolată Neagră',
        'item-hazelnut-chocolate': 'Ciocolată cu Alune',
        'item-mint-chocolate': 'Ciocolată cu Mentă',
        'item-ginger-mint': 'Limonadă Caldă Ghimbir & Mentă'
    }
};

// ==========================================
// LANGUAGE TOGGLE FUNCTIONALITY
// ==========================================
let currentLang = localStorage.getItem('caramelisLang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('caramelisLang', lang);
    
    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    
    // Add click handlers to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});

// ==========================================
// OPENING HOURS STATUS
// ==========================================
function updateOpeningStatus() {
    const statusElement = document.getElementById('opening-status');
    if (!statusElement) return;
    
    const now = new Date();
    const day = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    // Determine if weekend (Saturday = 6, Sunday = 0)
    const isWeekend = day === 0 || day === 6;
    const hours = isWeekend ? OPENING_HOURS.weekend : OPENING_HOURS.weekday;
    
    // Parse opening and closing times
    const [openHour, openMin] = hours.open.split(':').map(Number);
    const [closeHour, closeMin] = hours.close.split(':').map(Number);
    
    const openTime = openHour * 60 + openMin;
    let closeTime = closeHour * 60 + closeMin;
    
    // Handle midnight closing (00:00 next day)
    if (closeHour === 0) {
        closeTime = 24 * 60; // Treat as end of day
    }
    
    const statusDot = statusElement.querySelector('.status-dot');
    const statusText = statusElement.querySelector('.status-text');
    
    // Check if open
    if (currentTime >= openTime && currentTime < closeTime) {
        statusDot.classList.add('open');
        statusDot.classList.remove('closed');
        
        const closeDisplay = closeHour === 0 ? '00:00' : hours.close;
        statusText.textContent = currentLang === 'en' 
            ? `Open now until ${closeDisplay}` 
            : `Deschis acum până la ${closeDisplay}`;
    } else {
        statusDot.classList.add('closed');
        statusDot.classList.remove('open');
        
        statusText.textContent = currentLang === 'en' 
            ? `Closed – opens at ${hours.open}` 
            : `Închis – se deschide la ${hours.open}`;
    }
}

// Update status on load and every minute
if (document.getElementById('opening-status')) {
    updateOpeningStatus();
    setInterval(updateOpeningStatus, 60000);
}

// ==========================================
// PHOTO STRIPE NAVIGATION
// ==========================================
document.querySelectorAll('.stripe-item').forEach(item => {
    item.addEventListener('click', () => {
        const itemId = item.getAttribute('data-item');
        window.location.href = `menu.html#${itemId}`;
    });
});

// ==========================================
// GALLERY LIGHTBOX
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const galleryItems = document.querySelectorAll('.gallery-item');

let currentImageIndex = 0;
const galleryImages = Array.from(galleryItems).map(item => 
    item.querySelector('img').src
);

function openLightbox(index) {
    currentImageIndex = index;
    lightboxImg.src = galleryImages[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

// Event listeners for gallery
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
}

// Close lightbox on background click
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === 'ArrowRight') showNextImage();
});

// ==========================================
// INTERSECTION OBSERVER - Fade In Animation
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ==========================================
// SMOOTH SCROLL FOR MENU NAVIGATION
// ==========================================
document.querySelectorAll('.menu-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offset = 150; // Account for sticky headers
            const targetPosition = targetSection.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update active state
            document.querySelectorAll('.menu-nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// ==========================================
// SMOOTH SCROLL FOR HERO ANCHOR LINKS
// ==========================================
document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offset = 80;
            const targetPosition = targetSection.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// MENU NAV ACTIVE STATE ON SCROLL
// ==========================================
if (document.querySelector('.menu-nav')) {
    const sections = document.querySelectorAll('.menu-category');
    const navLinks = document.querySelectorAll('.menu-nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================
// SCROLL TO ANCHOR ON PAGE LOAD (Menu Items)
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    if (window.location.hash) {
        setTimeout(() => {
            const targetId = window.location.hash;
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offset = 150;
                const targetPosition = targetElement.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Add highlight animation
                targetElement.style.animation = 'none';
                setTimeout(() => {
                    targetElement.style.animation = 'fadeInUp 0.6s ease-out';
                }, 10);
            }
        }, 100);
    }
});

// ==========================================
// MOBILE MENU ENHANCEMENTS
// ==========================================
// Add touch-friendly horizontal scrolling for photo stripe
const stripeContainer = document.querySelector('.stripe-container');
if (stripeContainer) {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    stripeContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - stripeContainer.offsetLeft;
        scrollLeft = stripeContainer.scrollLeft;
    });
    
    stripeContainer.addEventListener('mouseleave', () => {
        isDown = false;
    });
    
    stripeContainer.addEventListener('mouseup', () => {
        isDown = false;
    });
    
    stripeContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - stripeContainer.offsetLeft;
        const walk = (x - startX) * 2;
        stripeContainer.scrollLeft = scrollLeft - walk;
    });
}

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Lazy load images (for future enhancement if needed)
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==========================================
// CONSOLE BRANDING (Easter Egg)
// ==========================================
console.log('%c🍰 Caramelis Cafe', 'color: #FF69B4; font-size: 24px; font-weight: bold;');
console.log('%cSweet moments, pink vibes, soufflé magic ✨', 'color: #FFC0CB; font-size: 14px;');
console.log('%cWebsite crafted with love 💕', 'color: #FF91A4; font-size: 12px;');

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active');
        document.body.style.overflow = navbarMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.navbar-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ==========================================
// NAVBAR SMOOTH SCROLL
// ==========================================
document.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Only handle anchor links on the same page
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href;
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offset = 80;
                const targetPosition = targetSection.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
let lastScroll = 0;
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(255, 105, 180, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(255, 105, 180, 0.1)';
    }
    
    lastScroll = currentScroll;
});
