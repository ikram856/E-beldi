import { useState, useEffect, useRef } from "react";

// ============================================================
// DATA
// ============================================================
const cooperativesData = [
    {
        id: 1,
        name: "Coopérative Argan Souss",
        region: "Agadir",
        lat: 30.4278,
        lng: -9.5981,
        rating: 4.8,
        reviews: 124,
        categories: ["Argan", "Huiles", "Cosmétiques"],
        image: "https://explore-agadirsoussmassa.com/wp-content/uploads/2020/04/argan321.jpg",
        coverImage: "https://cooperativekaouki.com/wp-content/uploads/2024/07/Le-Dictionnaire-Berbere.jpg",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Fondée en 2005, notre coopérative regroupe 45 femmes de la région du Souss qui travaillent l'huile d'argan selon des méthodes traditionnelles transmises de génération en génération.",
        members: 45,
        founded: 2005,
        phone: "+212 528 123 456",
        email: "argan.souss@coop.ma",
        address: "Route d'Ait Melloul, Agadir 80000",
        mapsLink: "https://maps.google.com/?q=30.4278,-9.5981",
        products: [
<<<<<<< HEAD
            { id: 101, name: "Huile d'Argan Pure", price: 520, unit: "100ml", category: "Huiles", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80", stock: 50 },
            { id: 102, name: "Savon Argan & Rose", price: 180, unit: "pièce", category: "Cosmétiques", image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", stock: 80 },
            { id: 103, name: "Crème Visage Argan", price: 750, unit: "50ml", category: "Cosmétiques", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80", stock: 30 },
            { id: 104, name: "Amlou Traditionnel", price: 320, unit: "250g", category: "Argan", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80", stock: 45 },
=======
            { id: 101, name: "Huile d'Argan Pure", price: 120, unit: "100ml", category: "Huiles", image: "https://plus.unsplash.com/premium_photo-1739831740991-7c37ce2a5d89?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", stock: 50 },
            { id: 102, name: "Savon Argan & Rose", price: 45, unit: "pièce", category: "Cosmétiques", image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", stock: 80 },
            { id: 103, name: "Crème Visage Argan", price: 180, unit: "50ml", category: "Cosmétiques", image: "https://media.istockphoto.com/id/182797917/fr/photo/lhuile-dolive-cr%C3%A8me-pour-le-visage.webp?a=1&b=1&s=612x612&w=0&k=20&c=q-jHlN8Iq1wPMrvCfHwvwsSyKx0CxqMZ6fW_KdGwX-s=", stock: 30 },
            { id: 104, name: "Amlou Traditionnel", price: 85, unit: "250g", category: "Argan", image: "data:image/jpeg;base64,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", stock: 45 },
>>>>>>> 476840f (Modification design page d'accueil et ajout de sections produits)
        ],
        reviewsList: [
            { name: "Sarah M.", rating: 5, text: "Huile d'argan exceptionnelle, pure et authentique. Livraison rapide!", date: "Mars 2025" },
            { name: "Fatima R.", rating: 5, text: "Produits magnifiques. On sent le travail artisanal de qualité.", date: "Fév 2025" },
            { name: "Marie L.", rating: 4, text: "Très satisfaite de ma commande. Je recommande vivement.", date: "Jan 2025" },
        ]
    },
    {
        id: 2,
        name: "Tapis Haut Atlas",
        region: "Marrakech",
        lat: 31.6295,
        lng: -7.9811,
        rating: 4.9,
        reviews: 89,
        categories: ["Artisanat", "Tapis", "Textile"],
        image: "https://media.istockphoto.com/id/1171675915/fr/photo/rug-street-shop-%C3%A0-fez-medina-maroc-afrique-du-nord.webp?a=1&b=1&s=612x612&w=0&k=20&c=tN-7Wld_cuV1NhebvAJ5s5L1bHaiv6lc9zC3szF-gKs=",
        coverImage: "https://images.unsplash.com/photo-1740168254713-1e8695f89ffe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFRhcGlzJTIwSGF1dCUyMEF0bGFzfGVufDB8fDB8fHww",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Nos 32 artisanes tissent des tapis berbères authentiques à la main depuis plus de 20 ans, perpétuant un art millénaire avec des laines naturelles teintées à base de plantes.",
        members: 32,
        founded: 2003,
        phone: "+212 524 234 567",
        email: "tapis.atlas@coop.ma",
        address: "Médina de Marrakech, Souk des tapis",
        mapsLink: "https://maps.google.com/?q=31.6295,-7.9811",
        products: [
<<<<<<< HEAD
            { id: 201, name: "Tapis Berbère 120x80", price: 7800, unit: "pièce", category: "Tapis", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=400&q=80", stock: 12 },
            { id: 202, name: "Coussin Brodé", price: 1800, unit: "pièce", category: "Textile", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80", stock: 25 },
            { id: 203, name: "Sac Berbère", price: 3500, unit: "pièce", category: "Artisanat", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", stock: 18 },
=======
            { id: 201, name: "Tapis Berbère 120x80", price: 850, unit: "pièce", category: "Tapis", image: "https://images.unsplash.com/photo-1723136240443-0ddeda3284eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFwaXMlMjBiZXJiZXJ8ZW58MHx8MHx8fDA%3D", stock: 12 },
            { id: 202, name: "Coussin Brodé", price: 220, unit: "pièce", category: "Textile", image: "https://plus.unsplash.com/premium_photo-1670256539401-ca1166876a26?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", stock: 25 },
            { id: 203, name: "Sac Berbère", price: 380, unit: "pièce", category: "Artisanat", image: "https://nomadcraftcosmetic.com/cdn/shop/files/PublicationInstagramMinimalisteCitationenBeigeetGris-3_8d716405-8bea-42bb-a340-d6e7b6357b8b.jpg?v=1751205519", stock: 18 },
>>>>>>> 476840f (Modification design page d'accueil et ajout de sections produits)
        ],
        reviewsList: [
            { name: "Alice B.", rating: 5, text: "Un tapis magnifique, les couleurs sont éclatantes!", date: "Avr 2025" },
            { name: "Nadia K.", rating: 5, text: "Qualité exceptionnelle, artisanat authentique.", date: "Mars 2025" },
        ]
    },
    {
        id: 3,
        name: "Safran de Taliouine",
        region: "Taroudant",
        lat: 30.5333,
        lng: -8.8833,
        rating: 4.7,
        reviews: 67,
        categories: ["Épices", "Safran", "Bio"],
        image: "https://images.unsplash.com/photo-1560076649-950a9ef4a860?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        coverImage: "https://www.laquotidienne.fr/wp-content/uploads/2019/11/maroc.jpg",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Nous cultivons le safran le plus précieux du monde dans les montagnes de Taliouine. 28 femmes récoltent à la main les stigmates dorés chaque automne.",
        members: 28,
        founded: 2008,
        phone: "+212 528 345 678",
        email: "safran.taliouine@coop.ma",
        address: "Taliouine, Province de Taroudant",
        mapsLink: "https://maps.google.com/?q=30.5333,-8.8833",
        products: [
<<<<<<< HEAD
            { id: 301, name: "Safran Pur Grade 1", price: 1200, unit: "1g", category: "Safran", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80", stock: 100 },
            { id: 302, name: "Thé au Safran", price: 420, unit: "50g", category: "Épices", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80", stock: 60 },
            { id: 303, name: "Miel & Safran", price: 780, unit: "200g", category: "Bio", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80", stock: 35 },
=======
            { id: 301, name: "Safran Pur Grade 1", price: 250, unit: "1g", category: "Safran", image: "https://media.istockphoto.com/id/1169813183/photo/saffron.jpg?s=2048x2048&w=is&k=20&c=cK2jzercfG8GlkCdnL_frVIl4snA1SWfo7h4TuHcPZU=", stock: 100 },
            { id: 302, name: "Thé au Safran", price: 95, unit: "50g", category: "Épices", image: "https://plus.unsplash.com/premium_photo-1731696604758-e7bb870ab222?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", stock: 60 },
            { id: 303, name: "Miel & Safran", price: 145, unit: "200g", category: "Bio", image: "https://www.madeinpaysdelangres.fr/wp-content/uploads/2020/11/FP-LaMontagneAuSafran-MielAcaciaAuSafran-001.jpg", stock: 35 },
>>>>>>> 476840f (Modification design page d'accueil et ajout de sections produits)
        ],
        reviewsList: [
            { name: "Jean P.", rating: 5, text: "Le meilleur safran que j'aie jamais goûté. Authentique.", date: "Mars 2025" },
            { name: "Amina S.", rating: 4, text: "Parfum envoûtant, qualité premium.", date: "Fév 2025" },
        ]
    },
    {
        id: 4,
        name: "Poterie Fès",
        region: "Fès",
        lat: 34.0181,
        lng: -5.0078,
        rating: 4.6,
        reviews: 112,
        categories: ["Artisanat", "Poterie", "Décoration"],
        image: "https://images.unsplash.com/photo-1553523292-1140e57d4f87?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        coverImage: "https://img-4.linternaute.com/qfaJYsy1PHp-1crKq3n1CTWBj-I=/1500x/smart/0baa88895e6742b29a231bfc70c85b55/ccmcms-linternaute/86505971.jpg",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "L'art de la zellige et de la poterie marocaine perpétué par 38 femmes artisanes de Fès el-Bali. Chaque pièce raconte l'histoire d'un savoir-faire millénaire.",
        members: 38,
        founded: 2001,
        phone: "+212 535 456 789",
        email: "poterie.fes@coop.ma",
        address: "Médina de Fès, Quartier des potiers",
        mapsLink: "https://maps.google.com/?q=34.0181,-5.0078",
        products: [
<<<<<<< HEAD
            { id: 401, name: "Tajine Décoratif", price: 1800, unit: "pièce", category: "Poterie", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", stock: 20 },
            { id: 402, name: "Bol Zellige", price: 950, unit: "pièce", category: "Décoration", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", stock: 40 },
            { id: 403, name: "Vase Peint", price: 2600, unit: "pièce", category: "Artisanat", image: "https://images.unsplash.com/photo-1609761781617-90e7e4e7cf03?w=400&q=80", stock: 15 },
=======
            { id: 401, name: "Tajine Décoratif", price: 320, unit: "pièce", category: "Poterie", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAH51YSCxuTvM7J4DlRu_wnIZ0a1hGn5AcGA&s", stock: 20 },
            { id: 402, name: "Bol Zellige", price: 180, unit: "pièce", category: "Décoration", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROAnHyeqEgDwIgY9invKTELH4nmFMa66FLXg&s", stock: 40 },
            { id: 403, name: "Vase Peint", price: 420, unit: "pièce", category: "Artisanat", image: "https://www.proantic.com/galerie/galerie-styles-et-chine/img/1138332-main-646e27a04d942.jpg", stock: 15 },
>>>>>>> 476840f (Modification design page d'accueil et ajout de sections produits)
        ],
        reviewsList: [
            { name: "Claire D.", rating: 5, text: "Des pièces magnifiques, vraie qualité artisanale!", date: "Avr 2025" },
            { name: "Hassan M.", rating: 4, text: "Beau travail, livraison soignée.", date: "Mars 2025" },
        ]
    },
];

const packagesData = [
    {
        id: "p1",
        name: "Assil ",
        price: 450,
        originalPrice: 580,
        description: "Un coffret luxueux réunissant les meilleurs produits à l'argan de 2 coopératives",
        cooperatives: ["Coopérative Argan Souss"],
        items: ["Huile d'Argan Pure 100ml", "Savon Argan & Rose x2", "Crème Visage Argan 50ml"],
        image: "https://www.arganell.com/wp-content/uploads/2024/05/BEAUTY-ESSENTIALS3.jpg",
        badge: "Best Seller"
    },
    {
        id: "p2",
        name: "Mokhtar",
        price: 980,
        originalPrice: 1250,
        description: "Une sélection premium de produits artisanaux et épices rares du Maroc",
        cooperatives: ["Tapis Haut Atlas", "Safran de Taliouine"],
        items: ["Safran Grade 1 (2g)", "Coussin Brodé", "Thé au Safran", "Miel & Safran"],
        image: "https://img.freepik.com/photos-premium/composition-plat-diverses-epices-mortiers-fond-ardoise-brune-vue-dessus_290431-9889.jpg?semt=ais_hybrid&w=740&q=80",
        badge: "Premium"
    },
    {
        id: "p3",
        name: "i-bladi",
        price: 720,
        originalPrice: 920,
        description: "Transformez votre intérieur avec l'artisanat marocain authentique",
        cooperatives: ["Poterie Fès", "Tapis Haut Atlas"],
        items: ["Bol Zellige", "Coussin Brodé", "Tajine Décoratif"],
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzPbgsNQWzDzpAq1OmewFopkCxp-UAfHoeAg&s",
        badge: "Nouveauté"
    },
];

const visibilityClients = [
    { name: "Hôtel La Mamounia", type: "Hôtel 5★", logo: "", description: "Fournisseur officiel en produits artisanaux et cosmétiques argan", image: "data:image/jpeg;base64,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" },
    { name: "Four Seasons Marrakech", type: "Hôtel 5★", logo: "", description: "Produits bien-être dans les suites et spa", image: "data:image/jpeg;base64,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" },
    { name: "VisitMarrakech", logo: "", description: "Coffrets cadeaux pour clients VIP et événements", image: "data:image/png;base64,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" },
    { name: "Air Arabia", type: "Compagnie Aérienne", logo: "", description: "Boutique duty-free et cadeaux d'entreprise", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80" },
];

const faqData = [
    { q: "Comment passer une commande ?", a: "Naviguez vers la coopérative de votre choix, sélectionnez vos produits et ajoutez-les au panier. Choisissez ensuite votre mode de livraison lors du checkout." },
    { q: "Quels sont les délais de livraison ?", a: "La livraison standard prend 3-5 jours ouvrables. La livraison express est disponible sous 24-48h pour les grandes villes." },
    { q: "Puis-je commander des produits personnalisés ?", a: "Oui ! Chaque page de coopérative dispose d'un formulaire de contact pour les commandes personnalisées. Vous pouvez décrire vos besoins spécifiques." },
    { q: "Les produits sont-ils certifiés ?", a: "Oui, toutes nos coopératives sont certifiées par le Ministère de l'Agriculture marocain et plusieurs possèdent des certifications bio internationales." },
    { q: "Comment soutenir les coopératives ?", a: "En achetant directement sur notre plateforme, vous garantissez que 85% du prix va directement aux artisanes. Vous pouvez aussi partager leurs pages sur les réseaux sociaux." },
    { q: "Quels modes de paiement sont acceptés ?", a: "Nous acceptons les cartes bancaires (Visa, Mastercard), le virement bancaire, et le paiement à la livraison pour le Maroc." },
];

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
    const [page, setPage] = useState("home");
    const [selectedCooperative, setSelectedCooperative] = useState(null);
    const [userType, setUserType] = useState(null); // 'client' | 'cooperative'
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [showChatbot, setShowChatbot] = useState(false);
    const [filterCategory, setFilterCategory] = useState("Tous");
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [authModal, setAuthModal] = useState(null);
    const [notification, setNotification] = useState(null);

    const showNotif = (msg, type = "success") => {
        setNotification({ msg, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const addToCart = (product, cooperative) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === product.id);
            if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { ...product, qty: 1, cooperativeName: cooperative.name }];
        });
        showNotif(`${product.name} ajouté au panier!`);
    };

    const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
    const updateQty = (id, qty) => {
        if (qty <= 0) return removeFromCart(id);
        setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
    };

    const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);

    const navigateTo = (p, coop = null) => {
        setPage(p);
        if (coop) setSelectedCooperative(coop);
        window.scrollTo(0, 0);
    };

    const allCategories = ["Tous", ...new Set(cooperativesData.flatMap(c => c.categories))];

    const filteredCoops = cooperativesData.filter(c => {
        const matchCat = filterCategory === "Tous" || c.categories.includes(filterCategory);
        const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchCat && matchSearch;
    });

    return (
        <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: "#faf7f2", minHeight: "100vh" }}>
            <link href="https://cdn.shopify.com/s/files/1/0846/2280/3252/files/how_moroccan_rugs_are_weaved_1.jpg?v=1747862870" rel="stylesheet" />

            <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --gold: #c9a84c;
          --gold-light: #e8d5a3;
          --gold-dark: #8b6914;
          --terracotta: #c4622d;
          --cream: #faf7f2;
          --dark: #1a1208;
          --text: #3d2b1f;
          --sand: #e8dcc8;
          --green: #4a6741;
        }
        body { background: var(--cream); }
        .btn-gold { background: linear-gradient(135deg, var(--gold), var(--gold-dark)); color: white; border: none; padding: 12px 28px; cursor: pointer; font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; transition: all 0.3s; }
        .btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(201,168,76,0.4); }
        .btn-outline { background: transparent; color: var(--gold); border: 1px solid var(--gold); padding: 11px 27px; cursor: pointer; font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; transition: all 0.3s; }
        .btn-outline:hover { background: var(--gold); color: white; }
        .card-shadow { box-shadow: 0 4px 30px rgba(26,18,8,0.08); }
        .section-title { font-size: clamp(28px, 4vw, 48px); font-weight: 300; color: var(--dark); letter-spacing: 2px; }
        .section-subtitle { font-family: 'Montserrat', sans-serif; font-size: 12px; letter-spacing: 4px; text-transform: uppercase; color: var(--gold); margin-bottom: 12px; }
        .ornament { display: flex; align-items: center; gap: 16px; margin: 12px 0 32px; }
        .ornament::before, .ornament::after { content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--gold-light), transparent); }
        .star { color: var(--gold); }
        input, textarea, select { font-family: 'Montserrat', sans-serif; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .fade-in { animation: fadeIn 0.6s ease forwards; }
        .map-pin { cursor: pointer; transition: all 0.3s; }
        .map-pin:hover { transform: scale(1.3); }
        .product-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(26,18,8,0.15); }
        .nav-link { cursor: pointer; font-family: 'Montserrat', sans-serif; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: var(--dark); transition: color 0.3s; padding: 4px 0; position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 1px; background: var(--gold); transition: width 0.3s; }
        .nav-link:hover::after { width: 100%; }
        .nav-link:hover { color: var(--gold); }
        .tag { display: inline-block; background: var(--gold-light); color: var(--gold-dark); padding: 4px 12px; font-family: 'Montserrat', sans-serif; font-size: 11px; letter-spacing: 1px; font-weight: 500; }
        .rating { display: flex; gap: 3px; align-items: center; }
        scrollbar-width: thin;
      `}</style>

            {/* NOTIFICATION */}
            {notification && (
                <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, background: notification.type === "success" ? "#4a6741" : "#c0392b", color: "white", padding: "14px 24px", fontFamily: "'Montserrat', sans-serif", fontSize: 13, boxShadow: "0 8px 30px rgba(0,0,0,0.2)", animation: "slideIn 0.3s ease" }}>
                    {notification.type === "success" ? "✓ " : "✗ "}{notification.msg}
                </div>
            )}

            {/* NAVBAR */}
            <Navbar page={page} navigateTo={navigateTo} cartCount={cartCount} setShowCart={setShowCart} isLoggedIn={isLoggedIn} setAuthModal={setAuthModal} userType={userType} />

            {/* PAGES */}
            {page === "home" && <HomePage navigateTo={navigateTo} />}
            {page === "map" && <MapPage cooperatives={filteredCoops} allCategories={allCategories} filterCategory={filterCategory} setFilterCategory={setFilterCategory} searchQuery={searchQuery} setSearchQuery={setSearchQuery} navigateTo={navigateTo} />}
            {page === "cooperative" && selectedCooperative && <CooperativePage coop={selectedCooperative} addToCart={addToCart} navigateTo={navigateTo} showNotif={showNotif} />}
            {page === "packages" && <PackagesPage packages={packagesData} addToCart={addToCart} />}
            {page === "visibility" && <VisibilityPage clients={visibilityClients} />}
            {page === "about" && <AboutPage />}
            {page === "dashboard" && <CooperativeDashboard />}

            {/* CART PANEL */}
            {showCart && <CartPanel cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} cartTotal={cartTotal} setShowCart={setShowCart} showNotif={showNotif} />}

            {/* CHATBOT */}
            <Chatbot show={showChatbot} setShow={setShowChatbot} faq={faqData} />

            {/* AUTH MODAL */}
            {authModal && <AuthModal type={authModal} setAuthModal={setAuthModal} setIsLoggedIn={setIsLoggedIn} setUserType={setUserType} navigateTo={navigateTo} showNotif={showNotif} />}
        </div>
    );
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar({ page, navigateTo, cartCount, setShowCart, isLoggedIn, setAuthModal, userType }) {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", h);
        return () => window.removeEventListener("scroll", h);
    }, []);

    return (
        <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: scrolled ? "rgba(250,247,242,0.97)" : "transparent", backdropFilter: scrolled ? "blur(10px)" : "none", borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none", transition: "all 0.4s", padding: "0 5%" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 75 }}>
                {/* LOGO */}
                <div onClick={() => navigateTo("home")} style={{ cursor: "pointer", display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: "#1a1208", letterSpacing: 3 }}>E-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
                    <div style={{ fontSize: 9, letterSpacing: 4, color: "#c9a84c", fontFamily: "'Montserrat',sans-serif", fontWeight: 400 }}>Le Maroc authentique, 
raconté par ses femmes.</div>
                </div>

                {/* NAV LINKS */}
                <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
                    {[["home","Accueil"],["map","Explorer"],["packages","Coffrets"],["visibility","Partenaires"],["about","À Propos"]].map(([p,l]) => (
                        <span key={p} onClick={() => navigateTo(p)} className="nav-link" style={{ color: page === p ? "#c9a84c" : undefined }}>
              {l}
            </span>
                    ))}
                </div>

                {/* RIGHT ACTIONS */}
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    {isLoggedIn && userType === "cooperative" && (
                        <span onClick={() => navigateTo("dashboard")} className="nav-link">Dashboard</span>
                    )}
                    {!isLoggedIn ? (
                        <>
                            <button onClick={() => setAuthModal("login")} className="btn-outline" style={{ padding: "8px 20px", fontSize: 11 }}>Connexion</button>
                            <button onClick={() => setAuthModal("register")} className="btn-gold" style={{ padding: "8px 20px", fontSize: 11 }}>S'inscrire</button>
                        </>
                    ) : (
                        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, cursor: "pointer" }}>
                            {userType === "cooperative" ? "🏪" : "👤"}
                        </div>
                    )}
                    <div onClick={() => setShowCart(true)} style={{ position: "relative", cursor: "pointer", padding: 8 }}>
                        <span style={{ fontSize: 20 }}>🛒</span>
                        {cartCount > 0 && (
                            <span style={{ position: "absolute", top: 0, right: 0, background: "#c9a84c", color: "white", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat',sans-serif", fontWeight: 600 }}>
                {cartCount}
              </span>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

// ============================================================
// HOME PAGE
// ============================================================
function HomePage({ navigateTo }) {
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    return (
        <div>
            {/* HERO */}
            <div style={{ height: "100vh", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "url('https://www.undp.org/sites/g/files/zskgke326/files/2022-05/Capsule_08_Still004.jpg') center/cover", filter: "brightness(0.55)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(26,18,8,0.6) 0%, rgba(201,168,76,0.15) 100%)" }} />

                {/* Decorative Moroccan Pattern */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #c9a84c, #c4622d, #c9a84c)" }} />

                <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 20px" }}>
                    <div className="fade-in">
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 6, color: "#c9a84c", marginBottom: 24, textTransform: "uppercase" }}>
                            ✦ Artisanat Authentique du Maroc ✦
                        </div>
                        <h1 style={{ fontSize: "clamp(42px,7vw,90px)", fontWeight: 300, color: "white", lineHeight: 1.1, marginBottom: 24, letterSpacing: 3 }}>
                            Les femmes qui <br/>
                            <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>font briller le Maroc</span>
                        </h1>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.8)", maxWidth: 560, margin: "0 auto 48px", fontWeight: 300, lineHeight: 1.8 }}>
                            Découvrez les coopératives féminines qui perpétuent les traditions artisanales marocaines. Achetez directement auprès des artisanes.
                        </p>
                        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                            <button onClick={() => navigateTo("map")} className="btn-gold" style={{ fontSize: 13, padding: "16px 40px" }}>
                                Explorer la Carte
                            </button>
                            <button onClick={() => navigateTo("packages")} className="btn-outline" style={{ fontSize: 13, padding: "15px 39px", borderColor: "rgba(201,168,76,0.7)", color: "#e8d5a3" }}>
                                Voir les Coffrets
                            </button>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 3, color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Découvrir</div>
                    <div style={{ width: 1, height: 50, background: "linear-gradient(to bottom, rgba(201,168,76,0.8), transparent)", animation: "pulse 2s infinite" }} />
                </div>
            </div>

            {/* VIDEO SECTION */}
            <div style={{ background: "#1a1208", padding: "100px 5%" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <div className="section-subtitle">Notre histoire</div>
                        <h2 className="section-title" style={{ color: "white" }}>Le Travail des Femmes</h2>
                        <div className="ornament">
                            <span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span>
                        </div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", maxWidth: 600, margin: "0 auto", lineHeight: 1.8 }}>
                            Découvrez comment ces femmes extraordinaires transforment des ressources naturelles en œuvres d'art et produits d'exception.
                        </p>
                    </div>

                    <div style={{ position: "relative", paddingBottom: "45%", height: 0, overflow: "hidden", maxWidth: 900, margin: "0 auto", border: "1px solid rgba(201,168,76,0.3)" }}>
                        <iframe
                            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                            src="https://www.youtube.com/embed/Nqinx6BRhmI?autoplay=0&rel=0"
                            title="Le travail des femmes coopératives"
                            allowFullScreen
                        />
                    </div>
                </div>
            </div>

            {/* STATS */}
            <div style={{ background: "white", padding: "80px 5%", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40, textAlign: "center" }}>
                    {[["143+","Artisanes"],["4","Régions"],["200+","Produits"],["4.8★","Note Moyenne"]].map(([n,l]) => (
                        <div key={l}>
                            <div style={{ fontSize: "clamp(36px,4vw,56px)", fontWeight: 300, color: "#c9a84c", letterSpacing: 2 }}>{n}</div>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 3, color: "#3d2b1f", textTransform: "uppercase", marginTop: 8 }}>{l}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* FEATURED COOPERATIVES */}
            <div style={{ padding: "100px 5%", background: "#faf7f2" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <div className="section-subtitle">À la Une</div>
                        <h2 className="section-title">Nos Coopératives</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 30 }}>
                        {cooperativesData.map(coop => (
                            <CoopCard key={coop.id} coop={coop} navigateTo={navigateTo} />
                        ))}
                    </div>

                    <div style={{ textAlign: "center", marginTop: 50 }}>
                        <button onClick={() => navigateTo("map")} className="btn-gold">Explorer Toutes les Coopératives</button>
                    </div>
                </div>
            </div>

            {/* PACKAGES PREVIEW */}
            <div style={{ background: "#1a1208", padding: "100px 5%" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <div className="section-subtitle" style={{ color: "#c9a84c" }}>Cadeaux</div>
                        <h2 className="section-title" style={{ color: "white" }}>Coffrets Multi-Coopératives</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 30 }}>
                        {packagesData.map(pkg => (
                            <PackageCard key={pkg.id} pkg={pkg} />
                        ))}
                    </div>
                    <div style={{ textAlign: "center", marginTop: 50 }}>
                        <button onClick={() => navigateTo("packages")} className="btn-outline" style={{ borderColor: "#c9a84c", color: "#c9a84c" }}>Voir Tous les Coffrets</button>
                    </div>
                </div>
            </div>

            {/* VISIBILITY */}
            <div style={{ padding: "100px 5%", background: "#faf7f2" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <div className="section-subtitle">Ils Nous Font Confiance</div>
                        <h2 className="section-title">Nos Partenaires</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>
                    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
                        {visibilityClients.map(c => (
                            <div key={c.name} style={{ background: "white", padding: "24px 32px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", minWidth: 160 }}>
                                <div style={{ fontSize: 32, marginBottom: 8 }}>{c.logo}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, fontWeight: 600, color: "#3d2b1f", letterSpacing: 1 }}>{c.name}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", marginTop: 4 }}>{c.type}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* FOOTER */}
            <Footer navigateTo={navigateTo} />
        </div>
    );
}

// ============================================================
// COOP CARD
// ============================================================
function CoopCard({ coop, navigateTo }) {
    return (
        <div className="product-card card-shadow" onClick={() => navigateTo("cooperative", coop)} style={{ background: "white", cursor: "pointer", transition: "all 0.3s", overflow: "hidden" }}>
            <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                <img src={coop.image} alt={coop.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s" }} onMouseOver={e => e.target.style.transform = "scale(1.05)"} onMouseOut={e => e.target.style.transform = "scale(1)"} />
                <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {coop.categories.slice(0,2).map(c => (
                        <span key={c} className="tag">{c}</span>
                    ))}
                </div>
            </div>
            <div style={{ padding: "20px 24px" }}>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 2, color: "#c9a84c", textTransform: "uppercase", marginBottom: 6 }}>{coop.region}</div>
                <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 10 }}>{coop.name}</h3>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ display: "flex", gap: 2 }}>
                        {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "#ddd", fontSize: 13 }}>★</span>)}
                    </div>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#666" }}>{coop.rating} ({coop.reviews} avis)</span>
                </div>
                <div style={{ marginTop: 16, borderTop: "1px solid #f0ebe2", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#666" }}>👥 {coop.members} artisanes</span>
                    <span style={{ color: "#c9a84c", fontSize: 18 }}>→</span>
                </div>
            </div>
        </div>
    );
}

// ============================================================
// MAP PAGE
// ============================================================
function MapPage({ cooperatives, allCategories, filterCategory, setFilterCategory, searchQuery, setSearchQuery, navigateTo }) {
    const [hoveredCoop, setHoveredCoop] = useState(null);

    // Simple Morocco SVG Map with pins
    const mapPoints = {
        "Agadir": { x: 18, y: 72 },
        "Marrakech": { x: 32, y: 58 },
        "Taroudant": { x: 22, y: 68 },
        "Fès": { x: 52, y: 32 },
    };

    return (
        <div style={{ paddingTop: 75, minHeight: "100vh", background: "#faf7f2" }}>
            {/* HEADER */}
            <div style={{ background: "#1a1208", padding: "60px 5%", textAlign: "center" }}>
                <div className="section-subtitle" style={{ color: "#c9a84c" }}>Découvrir</div>
                <h1 className="section-title" style={{ color: "white" }}>Explorer les Coopératives</h1>
                <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>

                {/* SEARCH & FILTER */}
                <div style={{ maxWidth: 700, margin: "20px auto 0", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                    <input
                        placeholder="Rechercher par nom, région, produit..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        style={{ flex: 1, minWidth: 250, padding: "14px 20px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(255,255,255,0.05)", color: "white", fontSize: 13, outline: "none" }}
                    />
                    <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{ padding: "14px 20px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.1)", color: "#c9a84c", fontSize: 13, outline: "none", cursor: "pointer" }}>
                        {allCategories.map(c => <option key={c} value={c} style={{ background: "#1a1208" }}>{c}</option>)}
                    </select>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 0, maxWidth: "100%", height: "calc(100vh - 280px)" }}>
                {/* MAP */}
                <div style={{ position: "relative", background: "#e8dcc8", overflow: "hidden" }}>
                    {/* Morocco Map Background */}
                    <div style={{ width: "100%", height: "100%", position: "relative", backgroundImage: "url('https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&q=40')", backgroundSize: "cover", backgroundPosition: "center", filter: "sepia(40%) brightness(0.7)" }} />

                    {/* Overlay for map style */}
                    <div style={{ position: "absolute", inset: 0, background: "rgba(232,220,200,0.6)" }} />

                    {/* Map pins */}
                    {cooperatives.map(coop => {
                        const pos = mapPoints[coop.region] || { x: 40, y: 50 };
                        const isHovered = hoveredCoop?.id === coop.id;
                        return (
                            <div
                                key={coop.id}
                                className="map-pin"
                                style={{ position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`, transform: `translate(-50%,-50%) scale(${isHovered ? 1.3 : 1})`, zIndex: isHovered ? 10 : 1, transition: "all 0.3s" }}
                                onMouseEnter={() => setHoveredCoop(coop)}
                                onMouseLeave={() => setHoveredCoop(null)}
                                onClick={() => navigateTo("cooperative", coop)}
                            >
                                <div style={{ position: "relative" }}>
                                    <div style={{ width: 44, height: 44, borderRadius: "50% 50% 50% 0", background: isHovered ? "#c4622d" : "#c9a84c", transform: "rotate(-45deg)", border: "3px solid white", boxShadow: "0 4px 15px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <span style={{ transform: "rotate(45deg)", fontSize: 16 }}>🏪</span>
                                    </div>

                                    {isHovered && (
                                        <div style={{ position: "absolute", bottom: 55, left: "50%", transform: "translateX(-50%)", background: "white", padding: "12px 16px", minWidth: 180, boxShadow: "0 8px 30px rgba(0,0,0,0.2)", zIndex: 20, animation: "fadeIn 0.2s ease" }}>
                                            <img src={coop.image} alt="" style={{ width: "100%", height: 80, objectFit: "cover", marginBottom: 8 }} />
                                            <div style={{ fontWeight: 500, fontSize: 14, color: "#1a1208" }}>{coop.name}</div>
                                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", marginTop: 2 }}>{coop.region}</div>
                                            <div style={{ display: "flex", gap: 2, marginTop: 4 }}>
                                                {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "#ddd", fontSize: 11 }}>★</span>)}
                                                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#666", marginLeft: 4 }}>{coop.rating}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {/* Legend */}
                    <div style={{ position: "absolute", bottom: 20, left: 20, background: "rgba(255,255,255,0.9)", padding: "12px 16px" }}>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, fontWeight: 600, color: "#1a1208", marginBottom: 8, letterSpacing: 1 }}>LÉGENDE</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                            <div style={{ width: 12, height: 12, background: "#c9a84c", borderRadius: "50%" }} />
                            <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#666" }}>Coopérative</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ width: 12, height: 12, background: "#c4622d", borderRadius: "50%" }} />
                            <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#666" }}>Sélectionnée</span>
                        </div>
                    </div>
                </div>

                {/* SIDEBAR */}
                <div style={{ overflowY: "auto", background: "white", borderLeft: "1px solid rgba(201,168,76,0.2)" }}>
                    <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid #f0ebe2" }}>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#666", letterSpacing: 1 }}>
                            {cooperatives.length} coopérative{cooperatives.length > 1 ? "s" : ""} trouvée{cooperatives.length > 1 ? "s" : ""}
                        </div>
                    </div>
                    {cooperatives.map(coop => (
                        <div key={coop.id} onMouseEnter={() => {}} onClick={() => navigateTo("cooperative", coop)} style={{ padding: "16px 20px", borderBottom: "1px solid #f0ebe2", cursor: "pointer", transition: "all 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#faf7f2"} onMouseOut={e => e.currentTarget.style.background = "white"}>
                            <div style={{ display: "flex", gap: 14 }}>
                                <img src={coop.image} alt="" style={{ width: 70, height: 70, objectFit: "cover", flexShrink: 0 }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 1, marginBottom: 3 }}>{coop.region}</div>
                                    <div style={{ fontSize: 16, fontWeight: 400, color: "#1a1208", marginBottom: 6 }}>{coop.name}</div>
                                    <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
                                        {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "#ddd", fontSize: 11 }}>★</span>)}
                                        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#666", marginLeft: 4 }}>({coop.reviews})</span>
                                    </div>
                                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                                        {coop.categories.map(c => <span key={c} className="tag" style={{ fontSize: 9 }}>{c}</span>)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ============================================================
// COOPERATIVE PAGE
// ============================================================
function CooperativePage({ coop, addToCart, navigateTo, showNotif }) {
    const [activeTab, setActiveTab] = useState("products");
    const [activeCategory, setActiveCategory] = useState("Tous");
    const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
    const [showContactSuccess, setShowContactSuccess] = useState(false);

    const coopCategories = ["Tous", ...new Set(coop.products.map(p => p.category))];
    const filteredProducts = coop.products.filter(p => activeCategory === "Tous" || p.category === activeCategory);

    const handleContact = () => {
        setShowContactSuccess(true);
        setContactForm({ name: "", email: "", message: "" });
        setTimeout(() => setShowContactSuccess(false), 4000);
    };

    return (
        <div style={{ paddingTop: 75 }}>
            {/* COVER */}
            <div style={{ height: 500, position: "relative", overflow: "hidden" }}>
                <img src={coop.coverImage} alt={coop.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(26,18,8,0.8) 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "40px 5%" }}>
                    <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
                        <div>
                            <button onClick={() => navigateTo("map")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>
                                ← RETOUR À LA CARTE
                            </button>
                            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                                {coop.categories.map(c => <span key={c} className="tag">{c}</span>)}
                            </div>
                            <h1 style={{ fontSize: "clamp(28px,4vw,52px)", fontWeight: 300, color: "white", letterSpacing: 2 }}>{coop.name}</h1>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#e8d5a3", marginTop: 8, letterSpacing: 2 }}>
                                📍 {coop.region} · Fondée en {coop.founded} · {coop.members} artisanes
                            </div>
                            <div style={{ display: "flex", gap: 4, marginTop: 10, alignItems: "center" }}>
                                {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "rgba(255,255,255,0.3)", fontSize: 16 }}>★</span>)}
                                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.7)", marginLeft: 8 }}>{coop.rating} · {coop.reviews} avis</span>
                            </div>
                        </div>
                        <a href={coop.mapsLink} target="_blank" rel="noreferrer" className="btn-gold" style={{ textDecoration: "none", display: "inline-block" }}>
                            📍 Voir sur Google Maps
                        </a>
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 5%" }}>

                {/* ABOUT + VIDEO */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, padding: "80px 0", alignItems: "start" }}>
                    <div>
                        <div className="section-subtitle">Notre Histoire</div>
                        <h2 style={{ fontSize: 36, fontWeight: 300, color: "#1a1208", marginBottom: 24 }}>À Propos de la Coopérative</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "#666", lineHeight: 1.9 }}>{coop.description}</p>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 32 }}>
                            {[["📍","Adresse",coop.address],["📞","Téléphone",coop.phone],["✉️","Email",coop.email],["🗓️","Fondée en",coop.founded]].map(([icon,label,val]) => (
                                <div key={label} style={{ padding: "16px", background: "#faf7f2", borderLeft: "3px solid #c9a84c" }}>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 1, marginBottom: 4 }}>{icon} {label}</div>
                                    <div style={{ fontSize: 14, color: "#1a1208" }}>{val}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="section-subtitle">Processus de Création</div>
                        <h2 style={{ fontSize: 36, fontWeight: 300, color: "#1a1208", marginBottom: 24 }}>Notre Savoir-Faire</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
                        <div style={{ position: "relative", paddingBottom: "56%", height: 0, overflow: "hidden", background: "#1a1208" }}>
                            <iframe style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }} src={coop.video} title="Processus de création" allowFullScreen />
                        </div>
                    </div>
                </div>

                {/* TABS */}
                <div style={{ borderBottom: "1px solid rgba(201,168,76,0.3)", display: "flex", gap: 0, marginBottom: 50 }}>
                    {[["products","Nos Produits"],["reviews","Avis Clients"],["contact","Contact & Commande Personnalisée"]].map(([tab,label]) => (
                        <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "16px 32px", border: "none", background: "none", borderBottom: activeTab === tab ? "2px solid #c9a84c" : "2px solid transparent", color: activeTab === tab ? "#c9a84c" : "#666", fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}>
                            {label}
                        </button>
                    ))}
                </div>

                {/* PRODUCTS TAB */}
                {activeTab === "products" && (
                    <div style={{ paddingBottom: 80 }}>
                        <div style={{ display: "flex", gap: 10, marginBottom: 40, flexWrap: "wrap" }}>
                            {coopCategories.map(cat => (
                                <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: "8px 20px", border: activeCategory === cat ? "none" : "1px solid #c9a84c", background: activeCategory === cat ? "linear-gradient(135deg,#c9a84c,#8b6914)" : "transparent", color: activeCategory === cat ? "white" : "#c9a84c", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 1, cursor: "pointer", transition: "all 0.3s" }}>
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 30 }}>
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} onAdd={() => addToCart(product, coop)} />
                            ))}
                        </div>
                    </div>
                )}

                {/* REVIEWS TAB */}
                {activeTab === "reviews" && (
                    <div style={{ paddingBottom: 80 }}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 24 }}>
                            {coop.reviewsList.map((r, i) => (
                                <div key={i} style={{ background: "white", padding: "28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                                    <div style={{ display: "flex", gap: 2, marginBottom: 12 }}>
                                        {[...Array(5)].map((_,j) => <span key={j} style={{ color: j < r.rating ? "#c9a84c" : "#ddd", fontSize: 16 }}>★</span>)}
                                    </div>
                                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#555", lineHeight: 1.7, fontStyle: "italic", marginBottom: 16 }}>"{r.text}"</p>
                                    <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #f0ebe2", paddingTop: 12 }}>
                                        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600, color: "#1a1208" }}>{r.name}</span>
                                        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999" }}>{r.date}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* CONTACT TAB */}
                {activeTab === "contact" && (
                    <div style={{ paddingBottom: 80, maxWidth: 700 }}>
                        <h3 style={{ fontSize: 28, fontWeight: 300, color: "#1a1208", marginBottom: 12 }}>Commande Personnalisée</h3>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.8, marginBottom: 32 }}>
                            Vous souhaitez un produit sur mesure ? Un grand volume pour votre établissement ? Décrivez votre projet et notre équipe vous répondra sous 48h.
                        </p>
                        {showContactSuccess ? (
                            <div style={{ background: "#4a6741", color: "white", padding: "20px 24px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, marginBottom: 20 }}>
                                ✓ Votre message a été envoyé ! Nous vous répondrons dans les 48h.
                            </div>
                        ) : null}
                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <input value={contactForm.name} onChange={e => setContactForm({...contactForm, name: e.target.value})} placeholder="Votre nom" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", background: "white", fontSize: 14, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                            <input value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} placeholder="Votre email" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", background: "white", fontSize: 14, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                            <textarea value={contactForm.message} onChange={e => setContactForm({...contactForm, message: e.target.value})} placeholder="Décrivez votre projet, les produits souhaités, les quantités..." rows={5} style={{ padding: "14px 18px", border: "1px solid #e8dcc8", background: "white", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "'Montserrat',sans-serif" }} />
                            <button onClick={handleContact} className="btn-gold" style={{ alignSelf: "flex-start" }}>Envoyer la Demande</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ============================================================
// PRODUCT CARD
// ============================================================
function ProductCard({ product, onAdd }) {
    return (
        <div className="product-card card-shadow" style={{ background: "white", overflow: "hidden", transition: "all 0.3s" }}>
            <div style={{ height: 200, overflow: "hidden" }}>
                <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: "20px" }}>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 1, marginBottom: 6 }}>{product.category}</div>
                <h4 style={{ fontSize: 18, fontWeight: 400, color: "#1a1208", marginBottom: 12 }}>{product.name}</h4>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <span style={{ fontSize: 22, fontWeight: 600, color: "#c9a84c" }}>{product.price} MAD</span>
                        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", marginLeft: 4 }}>/{product.unit}</span>
                    </div>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: product.stock > 10 ? "#4a6741" : "#c4622d" }}>
            {product.stock > 0 ? `${product.stock} en stock` : "Épuisé"}
          </span>
                </div>
                <button onClick={onAdd} className="btn-gold" style={{ width: "100%", marginTop: 14, padding: "11px" }} disabled={product.stock === 0}>
                    {product.stock > 0 ? "Ajouter au Panier" : "Épuisé"}
                </button>
            </div>
        </div>
    );
}

// ============================================================
// PACKAGES PAGE
// ============================================================
function PackagesPage({ packages, addToCart }) {
    return (
        <div style={{ paddingTop: 75, minHeight: "100vh" }}>
            <div style={{ background: "#1a1208", padding: "80px 5%", textAlign: "center" }}>
                <div className="section-subtitle" style={{ color: "#c9a84c" }}>Cadeaux</div>
                <h1 className="section-title" style={{ color: "white" }}>Coffrets Multi-Coopératives</h1>
                <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", maxWidth: 600, margin: "0 auto", lineHeight: 1.8 }}>
                    Des sélections curatées de produits provenant de plusieurs coopératives, pour des cadeaux authentiques et mémorables.
                </p>
            </div>

            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 5%" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(350px,1fr))", gap: 40 }}>
                    {packages.map(pkg => (
                        <PackageCard key={pkg.id} pkg={pkg} large onAdd={() => addToCart({ id: pkg.id, name: pkg.name, price: pkg.price, unit: "coffret", image: pkg.image, stock: 10 }, { name: "E-beldi" })} />
                    ))}
                </div>
            </div>
            <Footer navigateTo={() => {}} />
        </div>
    );
}

function PackageCard({ pkg, large, onAdd }) {
    return (
        <div className="product-card card-shadow" style={{ background: large ? "white" : "rgba(255,255,255,0.05)", overflow: "hidden", border: large ? "none" : "1px solid rgba(201,168,76,0.2)", transition: "all 0.3s" }}>
            <div style={{ position: "relative", height: large ? 250 : 180 }}>
                <img src={pkg.image} alt={pkg.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: 12, right: 12, background: "#c9a84c", color: "white", padding: "4px 12px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: 1 }}>
                    {pkg.badge}
                </div>
            </div>
            <div style={{ padding: large ? "28px" : "20px" }}>
                <h3 style={{ fontSize: large ? 24 : 18, fontWeight: 400, color: large ? "#1a1208" : "white", marginBottom: 10 }}>{pkg.name}</h3>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: large ? "#666" : "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 16 }}>{pkg.description}</p>
                <div style={{ marginBottom: 16 }}>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 1, color: "#c9a84c", marginBottom: 8 }}>INCLUS</div>
                    {pkg.items.map(item => (
                        <div key={item} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: large ? "#555" : "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                            <span style={{ color: "#c9a84c" }}>✦</span> {item}
                        </div>
                    ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${large ? "#f0ebe2" : "rgba(201,168,76,0.2)"}`, paddingTop: 16 }}>
                    <div>
                        <div style={{ fontSize: large ? 28 : 22, fontWeight: 600, color: "#c9a84c" }}>{pkg.price} MAD</div>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", textDecoration: "line-through" }}>{pkg.originalPrice} MAD</div>
                    </div>
                    {large && <button onClick={onAdd} className="btn-gold">Commander</button>}
                </div>
            </div>
        </div>
    );
}

// ============================================================
// VISIBILITY PAGE
// ============================================================
function VisibilityPage({ clients }) {
    return (
        <div style={{ paddingTop: 75, minHeight: "100vh" }}>
            <div style={{ background: "#1a1208", padding: "80px 5%", textAlign: "center" }}>
                <div className="section-subtitle" style={{ color: "#c9a84c" }}>Confiance</div>
                <h1 className="section-title" style={{ color: "white" }}>Nos Partenaires & Clients</h1>
                <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", maxWidth: 700, margin: "0 auto", lineHeight: 1.8 }}>
                    Des hôtels 5 étoiles aux grandes surfaces, nos coopératives fournissent des produits authentiques aux meilleurs établissements du Maroc et d'Europe.
                </p>
            </div>

            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 5%" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 30 }}>
                    {clients.map(c => (
                        <div key={c.name} className="card-shadow" style={{ background: "white", overflow: "hidden" }}>
                            <img src={c.image} alt={c.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                            <div style={{ padding: "24px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                                    <span style={{ fontSize: 28 }}>{c.logo}</span>
                                    <div>
                                        <div style={{ fontSize: 18, fontWeight: 400, color: "#1a1208" }}>{c.name}</div>
                                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", letterSpacing: 1 }}>{c.type}</div>
                                    </div>
                                </div>
                                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7 }}>{c.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA FOR BUSINESSES */}
                <div style={{ background: "#1a1208", padding: "60px", textAlign: "center", marginTop: 60 }}>
                    <div className="section-subtitle" style={{ color: "#c9a84c" }}>Votre Établissement</div>
                    <h2 style={{ fontSize: 36, fontWeight: 300, color: "white", marginBottom: 20 }}>Devenez Partenaire</h2>
                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.8 }}>
                        Vous gérez un hôtel, restaurant, spa ou boutique ? Approvisionnez-vous en produits artisanaux authentiques directement auprès de nos coopératives.
                    </p>
                    <button className="btn-gold">Nous Contacter</button>
                </div>
            </div>
            <Footer navigateTo={() => {}} />
        </div>
    );
}

// ============================================================
// ABOUT PAGE
// ============================================================
function AboutPage() {
    return (
        <div style={{ paddingTop: 75, minHeight: "100vh" }}>
            {/* HERO */}
            <div style={{ height: 500, position: "relative", overflow: "hidden" }}>
                <img src="src/E-beldi.jpeg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4)" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                    <div>
                        <div className="section-subtitle" style={{ color: "#c9a84c" }}>Notre Mission</div>
                        <h1 className="section-title" style={{ color: "white", marginBottom: 20 }}>À Propos de <E-beldi></E-beldi></h1>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 5%" }}>
                {/* MISSION */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", marginBottom: 100 }}>
                    <div>
                        <div className="section-subtitle">Notre Vision</div>
                        <h2 style={{ fontSize: 40, fontWeight: 300, color: "#1a1208", marginBottom: 24 }}>Connecter les Artisanes au Monde</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "#555", lineHeight: 1.9, marginBottom: 20 }}>
                            E-beldi est née d'une conviction : les femmes artisanes du Maroc méritent une vitrine digitale à la hauteur de leur talent. Notre plateforme leur offre un accès direct au marché national et international.
                        </p>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "#555", lineHeight: 1.9 }}>
                            En achetant sur E-beldi, vous participez directement à l'autonomisation économique de ces femmes extraordinaires qui perpétuent un patrimoine culturel inestimable.
                        </p>
                    </div>
                    <img src="https://www.pariscommerces.fr/fileadmin/_processed_/c/9/csm_Artisans-du-Monde-boutique-%C3%A9ph%C3%A9m%C3%A8re-paris-10e_77f53619c7.jpg" alt="" style={{ width: "100%", height: 400, objectFit: "cover" }} />
                </div>

                {/* VALUES */}
                <div style={{ textAlign: "center", marginBottom: 60 }}>
                    <div className="section-subtitle">Ce qui Nous Guide</div>
                    <h2 className="section-title">Nos Valeurs</h2>
                    <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30, marginBottom: 100 }}>
                    {[
                        ["🌿","Authenticité","Chaque produit est fabriqué selon des méthodes traditionnelles, avec des matières premières locales et naturelles."],
                        ["💫","Équité","85% du prix de vente revient directement aux artisanes. Pas d'intermédiaires abusifs."],
                        ["🌍","Impact","Nous soutenons le développement durable et la préservation du patrimoine culturel marocain."],
                    ].map(([icon,title,desc]) => (
                        <div key={title} style={{ padding: "40px 30px", background: "white", textAlign: "center", boxShadow: "0 4px 30px rgba(0,0,0,0.06)", borderTop: "3px solid #c9a84c" }}>
                            <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
                            <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", marginBottom: 12 }}>{title}</h3>
                            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.8 }}>{desc}</p>
                        </div>
                    ))}
                </div>

                {/* TEAM */}
                <div style={{ textAlign: "center", marginBottom: 60 }}>
                    <div className="section-subtitle">L'Équipe</div>
                    <h2 className="section-title">Notre Équipe</h2>
                    <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 30 }}>
                    {[
                        { name: "Rania Sellak", role: "Developpeur Front End", img: "src/rani.jpeg" },
                        { name: "Mossab sadki", role: "Developpeur Back End", img: "src/mossab.jpeg" },
                        { name: "Hiba el hjouji", role: "Communication et marketing", img: "src/hiba.jpeg" },
                        { name: "Ikram ezziouani", role: " Designer", img: "src/ikram.jpeg" },
                    ].map(m => (
                        <div key={m.name} style={{ textAlign: "center" }}>
                            <img src={m.img} alt={m.name} style={{ width: 140, height: 140, objectFit: "cover", borderRadius: "50%", border: "3px solid #c9a84c", marginBottom: 16 }} />
                            <div style={{ fontSize: 18, fontWeight: 400, color: "#1a1208" }}>{m.name}</div>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", letterSpacing: 1, marginTop: 4 }}>{m.role}</div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer navigateTo={() => {}} />
        </div>
    );
}

// ============================================================
// COOPERATIVE DASHBOARD
// ============================================================
function CooperativeDashboard() {
    const [products, setProducts] = useState([
        { id: 1, name: "Huile d'Argan Pure", price: 120, stock: 50, category: "Huiles" },
        { id: 2, name: "Savon Argan & Rose", price: 45, stock: 80, category: "Cosmétiques" },
    ]);
    const [newProduct, setNewProduct] = useState({ name: "", price: "", stock: "", category: "" });
    const [activeSection, setActiveSection] = useState("products");

    const addProduct = () => {
        if (!newProduct.name || !newProduct.price) return;
        setProducts(prev => [...prev, { id: Date.now(), ...newProduct, price: +newProduct.price, stock: +newProduct.stock }]);
        setNewProduct({ name: "", price: "", stock: "", category: "" });
    };

    return (
        <div style={{ paddingTop: 75, minHeight: "100vh", background: "#f5f1eb" }}>
            <div style={{ background: "#1a1208", padding: "40px 5%" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                    <h1 style={{ fontSize: 32, fontWeight: 300, color: "white", marginBottom: 6 }}>Tableau de Bord Coopérative</h1>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#c9a84c", letterSpacing: 2 }}>COOPÉRATIVE ARGAN SOUSS</div>
                </div>
            </div>

            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 5%", display: "grid", gridTemplateColumns: "240px 1fr", gap: 30 }}>
                {/* SIDEBAR */}
                <div style={{ background: "white", padding: "20px 0", height: "fit-content", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                    {[["products","📦 Mes Produits"],["orders","🛒 Commandes"],["stats","📊 Statistiques"],["profile","⚙️ Profil"],["location","📍 Localisation"]].map(([s,l]) => (
                        <div key={s} onClick={() => setActiveSection(s)} style={{ padding: "14px 24px", cursor: "pointer", background: activeSection === s ? "#faf7f2" : "white", borderLeft: activeSection === s ? "3px solid #c9a84c" : "3px solid transparent", fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: activeSection === s ? "#c9a84c" : "#555", letterSpacing: 1, transition: "all 0.2s" }}>
                            {l}
                        </div>
                    ))}
                </div>

                {/* MAIN CONTENT */}
                <div>
                    {/* STATS CARDS */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, marginBottom: 30 }}>
                        {[["156","Commandes ce mois","↑ 12%"],["18,450 MAD","Revenus","↑ 8%"],["4","Produits","→ Stable"],["4.8★","Note moyenne","↑ 0.2"]].map(([v,l,t]) => (
                            <div key={l} style={{ background: "white", padding: "20px 24px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                                <div style={{ fontSize: 24, fontWeight: 600, color: "#c9a84c", marginBottom: 4 }}>{v}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", letterSpacing: 1 }}>{l}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#4a6741", marginTop: 6 }}>{t}</div>
                            </div>
                        ))}
                    </div>

                    {activeSection === "products" && (
                        <div>
                            {/* ADD PRODUCT */}
                            <div style={{ background: "white", padding: "28px", marginBottom: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                                <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 20 }}>Ajouter un Produit</h3>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: 12 }}>
                                    {[["name","Nom du produit"],["price","Prix (MAD)"],["stock","Stock"],["category","Catégorie"]].map(([field,ph]) => (
                                        <input key={field} value={newProduct[field]} onChange={e => setNewProduct({...newProduct, [field]: e.target.value})} placeholder={ph} style={{ padding: "12px 16px", border: "1px solid #e8dcc8", fontSize: 13, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                                    ))}
                                    <button onClick={addProduct} className="btn-gold" style={{ padding: "12px 24px", whiteSpace: "nowrap" }}>+ Ajouter</button>
                                </div>
                            </div>

                            {/* PRODUCTS TABLE */}
                            <div style={{ background: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                    <thead>
                                    <tr style={{ borderBottom: "2px solid #c9a84c" }}>
                                        {["Produit","Prix","Stock","Catégorie","Actions"].map(h => (
                                            <th key={h} style={{ padding: "16px 20px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 2, color: "#c9a84c", textTransform: "uppercase" }}>{h}</th>
                                        ))}
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {products.map((p, i) => (
                                        <tr key={p.id} style={{ borderBottom: "1px solid #f0ebe2", background: i % 2 === 0 ? "white" : "#faf7f2" }}>
                                            <td style={{ padding: "14px 20px", fontSize: 15, color: "#1a1208" }}>{p.name}</td>
                                            <td style={{ padding: "14px 20px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#c9a84c", fontWeight: 600 }}>{p.price} MAD</td>
                                            <td style={{ padding: "14px 20px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: p.stock > 10 ? "#4a6741" : "#c4622d" }}>{p.stock}</td>
                                            <td style={{ padding: "14px 20px" }}><span className="tag">{p.category}</span></td>
                                            <td style={{ padding: "14px 20px" }}>
                                                <button onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))} style={{ background: "none", border: "1px solid #c4622d", color: "#c4622d", padding: "6px 14px", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 11 }}>Supprimer</button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeSection === "location" && (
                        <div style={{ background: "white", padding: "28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                            <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 20 }}>Notre Localisation</h3>
                            <div style={{ background: "#faf7f2", padding: "24px", borderLeft: "3px solid #c9a84c", marginBottom: 24 }}>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#666", marginBottom: 8 }}>📍 Adresse actuelle</div>
                                <div style={{ fontSize: 16, color: "#1a1208" }}>Route d'Ait Melloul, Agadir 80000</div>
                            </div>
                            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="btn-gold" style={{ textDecoration: "none", display: "inline-block" }}>
                                🗺️ Ouvrir Google Maps
                            </a>
                            <div style={{ marginTop: 24 }}>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999", marginBottom: 12 }}>METTRE À JOUR L'ADRESSE</div>
                                <input placeholder="Nouvelle adresse" style={{ width: "100%", padding: "12px 16px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none", marginBottom: 12 }} />
                                <input placeholder="Lien Google Maps" style={{ width: "100%", padding: "12px 16px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none", marginBottom: 12 }} />
                                <button className="btn-gold">Mettre à jour</button>
                            </div>
                        </div>
                    )}

                    {activeSection === "orders" && (
                        <div style={{ background: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                            <div style={{ padding: "20px 24px", borderBottom: "1px solid #f0ebe2" }}>
                                <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208" }}>Commandes Récentes</h3>
                            </div>
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                <tr style={{ borderBottom: "1px solid #c9a84c" }}>
                                    {["#","Client","Produits","Total","Statut","Date"].map(h => <th key={h} style={{ padding: "14px 20px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 1, color: "#c9a84c" }}>{h}</th>)}
                                </tr>
                                </thead>
                                <tbody>
                                {[
                                    ["#1042","Sarah M.","Huile Argan x2","240 MAD","Expédié","01/03/2025"],
                                    ["#1041","Jean P.","Savon Argan x3","135 MAD","En cours","28/02/2025"],
                                    ["#1040","Amina B.","Crème Visage","180 MAD","Livré","25/02/2025"],
                                ].map((row,i) => (
                                    <tr key={i} style={{ borderBottom: "1px solid #f0ebe2" }}>
                                        {row.map((cell,j) => (
                                            <td key={j} style={{ padding: "14px 20px", fontFamily: j === 0 ? "'Montserrat',sans-serif" : undefined, fontSize: j === 0 ? 12 : 14, color: j === 4 ? (cell === "Livré" ? "#4a6741" : cell === "Expédié" ? "#c9a84c" : "#c4622d") : "#555" }}>
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// ============================================================
// CART PANEL
// ============================================================
function CartPanel({ cart, removeFromCart, updateQty, cartTotal, setShowCart, showNotif }) {
    const [step, setStep] = useState("cart"); // cart | delivery | confirm
    const [delivery, setDelivery] = useState("standard");

    const deliveryCost = delivery === "express" ? 50 : delivery === "standard" ? 25 : 0;
    const total = cartTotal + deliveryCost;

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 2000 }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} onClick={() => setShowCart(false)} />
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "min(480px,95vw)", background: "white", display: "flex", flexDirection: "column", animation: "slideIn 0.3s ease" }}>
                {/* HEADER */}
                <div style={{ padding: "24px 28px", background: "#1a1208", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h2 style={{ color: "white", fontSize: 20, fontWeight: 300 }}>Mon Panier</h2>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", marginTop: 2 }}>{cart.length} article{cart.length > 1 ? "s" : ""}</div>
                    </div>
                    <button onClick={() => setShowCart(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", fontSize: 24, cursor: "pointer" }}>✕</button>
                </div>

                {/* STEPS */}
                <div style={{ display: "flex", background: "#faf7f2", borderBottom: "1px solid #e8dcc8" }}>
                    {[["cart","Panier"],["delivery","Livraison"],["confirm","Confirmation"]].map(([s,l], i) => (
                        <div key={s} style={{ flex: 1, padding: "12px", textAlign: "center", fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 1, color: step === s ? "#c9a84c" : "#999", borderBottom: step === s ? "2px solid #c9a84c" : "2px solid transparent", cursor: "pointer" }} onClick={() => step !== "confirm" && setStep(s)}>
                            {i+1}. {l}
                        </div>
                    ))}
                </div>

                {/* CART ITEMS */}
                {step === "cart" && (
                    <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
                        {cart.length === 0 ? (
                            <div style={{ textAlign: "center", padding: "60px 20px", color: "#999", fontFamily: "'Montserrat',sans-serif", fontSize: 13 }}>
                                <div style={{ fontSize: 40, marginBottom: 12 }}>🛒</div>
                                Votre panier est vide
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.id} style={{ display: "flex", gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: "1px solid #f0ebe2" }}>
                                    <img src={item.image} alt={item.name} style={{ width: 70, height: 70, objectFit: "cover", flexShrink: 0 }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 15, color: "#1a1208", marginBottom: 4 }}>{item.name}</div>
                                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", marginBottom: 8 }}>{item.cooperativeName}</div>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: 8, border: "1px solid #e8dcc8" }}>
                                                <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: 28, height: 28, border: "none", background: "none", cursor: "pointer", fontSize: 16, color: "#666" }}>-</button>
                                                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                                                <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: 28, height: 28, border: "none", background: "none", cursor: "pointer", fontSize: 16, color: "#666" }}>+</button>
                                            </div>
                                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 600, color: "#c9a84c", fontSize: 15 }}>{item.price * item.qty} MAD</div>
                                        </div>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 18, alignSelf: "flex-start" }}>✕</button>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* DELIVERY */}
                {step === "delivery" && (
                    <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
                        <h3 style={{ fontSize: 18, fontWeight: 400, marginBottom: 20, color: "#1a1208" }}>Mode de Livraison</h3>
                        {[
                            ["standard","Livraison Standard","3-5 jours ouvrables","25 MAD"],
                            ["express","Livraison Express","24-48 heures","50 MAD"],
                            ["pickup","Retrait en Coopérative","À votre convenance","Gratuit"],
                        ].map(([val,title,desc,price]) => (
                            <div key={val} onClick={() => setDelivery(val)} style={{ padding: "18px 20px", border: `2px solid ${delivery === val ? "#c9a84c" : "#e8dcc8"}`, background: delivery === val ? "#faf7f2" : "white", cursor: "pointer", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s" }}>
                                <div>
                                    <div style={{ fontSize: 15, color: "#1a1208", marginBottom: 4 }}>{title}</div>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999" }}>{desc}</div>
                                </div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 600, color: "#c9a84c", fontSize: 14 }}>{price}</div>
                            </div>
                        ))}
                    </div>
                )}

                {/* CONFIRM */}
                {step === "confirm" && (
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 28px", textAlign: "center" }}>
                        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#4a6741,#2d4a2a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 20 }}>✓</div>
                        <h3 style={{ fontSize: 24, fontWeight: 300, color: "#1a1208", marginBottom: 12 }}>Commande Confirmée !</h3>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.8 }}>
                            Merci pour votre commande. Vous recevrez un email de confirmation avec le suivi de votre colis.
                        </p>
                        <div style={{ marginTop: 30, padding: "16px 24px", background: "#faf7f2", width: "100%" }}>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999", marginBottom: 4 }}>TOTAL PAYÉ</div>
                            <div style={{ fontSize: 28, fontWeight: 600, color: "#c9a84c" }}>{total} MAD</div>
                        </div>
                    </div>
                )}

                {/* FOOTER */}
                {step !== "confirm" && (
                    <div style={{ padding: "20px 28px", borderTop: "1px solid #e8dcc8", background: "white" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666" }}>
                            <span>Sous-total</span><span>{cartTotal} MAD</span>
                        </div>
                        {step === "delivery" && (
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666" }}>
                                <span>Livraison</span><span>{deliveryCost === 0 ? "Gratuit" : `${deliveryCost} MAD`}</span>
                            </div>
                        )}
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20, borderTop: "1px solid #e8dcc8", paddingTop: 12, fontSize: 18, color: "#1a1208" }}>
                            <span>Total</span><span style={{ color: "#c9a84c", fontWeight: 600 }}>{step === "delivery" ? total : cartTotal} MAD</span>
                        </div>
                        <button onClick={() => {
                            if (step === "cart" && cart.length > 0) setStep("delivery");
                            else if (step === "delivery") setStep("confirm");
                        }} className="btn-gold" style={{ width: "100%", padding: "15px" }} disabled={cart.length === 0}>
                            {step === "cart" ? "Choisir la Livraison →" : "Confirmer la Commande →"}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

// ============================================================
// CHATBOT
// ============================================================
function Chatbot({ show, setShow, faq }) {
    const [messages, setMessages] = useState([
        { from: "bot", text: "Bonjour ! Je suis l'assistant E-beldi. Je peux vous aider avec vos questions sur nos coopératives, produits, et livraisons. Comment puis-je vous aider?" }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const getResponse = (msg) => {
        const lower = msg.toLowerCase();
        if (lower.includes("livraison") || lower.includes("délai")) return "La livraison standard prend 3-5 jours ouvrables (25 MAD). L'express est disponible sous 24-48h (50 MAD). Le retrait en coopérative est gratuit!";
        if (lower.includes("paiement") || lower.includes("payer")) return "Nous acceptons les cartes Visa/Mastercard, le virement bancaire, et le paiement à la livraison pour les adresses au Maroc.";
        if (lower.includes("coopérative") || lower.includes("artisane")) return "Nous travaillons avec 4 coopératives de femmes: Argan Souss (Agadir), Tapis Haut Atlas (Marrakech), Safran de Taliouine (Taroudant) et Poterie Fès (Fès).";
        if (lower.includes("argan")) return "L'huile d'argan est produite par la Coopérative Argan Souss à Agadir. Nos produits sont 100% naturels et certifiés. Visitez leur page pour découvrir toute leur gamme!";
        if (lower.includes("personnalis") || lower.includes("commande spéciale")) return "Oui! Chaque coopérative accepte les commandes personnalisées. Rendez-vous sur la page de la coopérative et utilisez le formulaire de contact sous l'onglet 'Contact'.";
        if (lower.includes("retour") || lower.includes("remboursement")) return "Nous offrons un remboursement complet sous 14 jours si vous n'êtes pas satisfait. Contactez-nous par email pour initier le processus.";
        if (lower.includes("certif") || lower.includes("bio")) return "Toutes nos coopératives sont certifiées par le Ministère de l'Agriculture marocain. Plusieurs ont aussi des certifications bio internationales (Ecocert, etc.).";
        if (lower.includes("projet") || lower.includes("construire") || lower.includes("créer coopérative")) return "Pour créer une coopérative: 1) Rassemblez au minimum 7 membres fondateurs 2) Rédigez les statuts 3) Déposez le dossier à l'ODCO (Office du Développement de la Coopération) 4) Obtenez votre numéro d'immatriculation. Notre équipe peut vous accompagner!";
        if (lower.includes("contact") || lower.includes("aide")) return "Vous pouvez nous contacter par: Email: contact@E-beldi.ma | Tél: +212 528 000 000 | Ou via le formulaire de chaque coopérative.";
        return "Je ne suis pas sûr de comprendre votre question. Vous pouvez me demander des infos sur la livraison, les coopératives, les produits, les paiements, ou les étapes de création d'un projet coopératif!";
    };

    const sendMessage = () => {
        if (!input.trim()) return;
        const userMsg = input.trim();
        setMessages(prev => [...prev, { from: "user", text: userMsg }]);
        setInput("");
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { from: "bot", text: getResponse(userMsg) }]);
        }, 1200);
    };

    return (
        <>
            {/* FAB */}
            <button onClick={() => setShow(!show)} style={{ position: "fixed", bottom: 30, right: 30, width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", border: "none", cursor: "pointer", boxShadow: "0 8px 25px rgba(201,168,76,0.5)", fontSize: 24, zIndex: 1000, animation: show ? "none" : "pulse 3s infinite" }}>
                {show ? "✕" : "💬"}
            </button>

            {show && (
                <div style={{ position: "fixed", bottom: 105, right: 30, width: "min(380px,90vw)", height: 520, background: "white", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column", zIndex: 999, animation: "fadeIn 0.3s ease", border: "1px solid rgba(201,168,76,0.2)" }}>
                    {/* Header */}
                    <div style={{ background: "#1a1208", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
                        <div>
                            <div style={{ color: "white", fontSize: 15, fontWeight: 400 }}>Assistant E-beldi</div>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 1 }}>EN LIGNE · Réponse immédiate</div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
                        {messages.map((m, i) => (
                            <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
                                <div style={{ maxWidth: "80%", padding: "10px 14px", background: m.from === "user" ? "linear-gradient(135deg,#c9a84c,#8b6914)" : "#faf7f2", color: m.from === "user" ? "white" : "#333", fontFamily: "'Montserrat',sans-serif", fontSize: 13, lineHeight: 1.5, borderRadius: m.from === "user" ? "12px 12px 0 12px" : "12px 12px 12px 0" }}>
                                    {m.text}
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: "#faf7f2", width: "fit-content" }}>
                                {[...Array(3)].map((_,i) => (
                                    <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#c9a84c", animation: "pulse 1.4s infinite", animationDelay: `${i*0.2}s` }} />
                                ))}
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick replies */}
                    <div style={{ padding: "8px 12px", borderTop: "1px solid #f0ebe2", display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {["Livraison","Paiement","Coopératives","Créer un projet"].map(q => (
                            <button key={q} onClick={() => { setInput(q); }} style={{ background: "none", border: "1px solid #c9a84c", color: "#c9a84c", padding: "4px 10px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, cursor: "pointer", borderRadius: 12 }}>
                                {q}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div style={{ padding: "12px 16px", borderTop: "1px solid #f0ebe2", display: "flex", gap: 10 }}>
                        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Posez votre question..." style={{ flex: 1, padding: "10px 14px", border: "1px solid #e8dcc8", fontSize: 13, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                        <button onClick={sendMessage} className="btn-gold" style={{ padding: "10px 16px" }}>→</button>
                    </div>
                </div>
            )}
        </>
    );
}

// ============================================================
// AUTH MODAL
// ============================================================
function AuthModal({ type, setAuthModal, setIsLoggedIn, setUserType, navigateTo, showNotif }) {
    const [form, setForm] = useState({ email: "", password: "", name: "", userType: "client" });
    const [step, setStep] = useState(type);

    const handleSubmit = () => {
        setIsLoggedIn(true);
        setUserType(form.userType);
        setAuthModal(null);
        if (form.userType === "cooperative") navigateTo("dashboard");
        showNotif(`Bienvenue sur E-beldi!`);
    };

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} onClick={() => setAuthModal(null)} />
            <div style={{ position: "relative", background: "white", width: "min(460px,90vw)", padding: "40px", zIndex: 1, animation: "fadeIn 0.3s ease" }}>
                <button onClick={() => setAuthModal(null)} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#999" }}>✕</button>

                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: "#1a1208", letterSpacing: 3 }}>E-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
                    <h2 style={{ fontSize: 28, fontWeight: 300, color: "#1a1208", marginTop: 16 }}>
                        {step === "login" ? "Connexion" : "Créer un Compte"}
                    </h2>
                </div>

                {step === "register" && (
                    <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                        {[["client","🛒 Client"],["cooperative","🏪 Coopérative"]].map(([t,l]) => (
                            <button key={t} onClick={() => setForm({...form, userType: t})} style={{ flex: 1, padding: "12px", border: `2px solid ${form.userType === t ? "#c9a84c" : "#e8dcc8"}`, background: form.userType === t ? "#faf7f2" : "white", fontFamily: "'Montserrat',sans-serif", fontSize: 12, cursor: "pointer", color: form.userType === t ? "#c9a84c" : "#666" }}>
                                {l}
                            </button>
                        ))}
                    </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {step === "register" && (
                        <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Votre nom" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none" }} />
                    )}
                    <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none" }} />
                    <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Mot de passe" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none" }} />
                    <button onClick={handleSubmit} className="btn-gold" style={{ padding: "15px", fontSize: 13 }}>
                        {step === "login" ? "Se Connecter" : "Créer mon Compte"}
                    </button>
                </div>

                <div style={{ textAlign: "center", marginTop: 20, fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999" }}>
                    {step === "login" ? (
                        <>Pas encore de compte? <span onClick={() => setStep("register")} style={{ color: "#c9a84c", cursor: "pointer" }}>S'inscrire</span></>
                    ) : (
                        <>Déjà inscrit? <span onClick={() => setStep("login")} style={{ color: "#c9a84c", cursor: "pointer" }}>Se connecter</span></>
                    )}
                </div>
            </div>
        </div>
    );
}

// ============================================================
// FOOTER
// ============================================================
function Footer({ navigateTo }) {
    return (
        <footer style={{ background: "#1a1208", padding: "80px 5% 40px", color: "rgba(255,255,255,0.6)" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 60, marginBottom: 60 }}>
                    <div>
                        <div style={{ fontSize: 22, fontWeight: 600, color: "white", letterSpacing: 3, marginBottom: 12 }}>E-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, lineHeight: 1.8, maxWidth: 280 }}>
                            Connecter les coopératives féminines du Maroc au monde entier. Chaque achat soutient directement les artisanes.
                        </p>
                        <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                            {["f","in","@","▶"].map(s => (
                                <div key={s} style={{ width: 36, height: 36, border: "1px solid rgba(201,168,76,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#c9a84c", cursor: "pointer", fontSize: 14, transition: "all 0.3s" }} onMouseOver={e => e.currentTarget.style.background = "rgba(201,168,76,0.1)"} onMouseOut={e => e.currentTarget.style.background = "none"}>
                                    {s}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 style={{ color: "white", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>Navigation</h4>
                        {["Accueil","Explorer","Coffrets","Partenaires","À Propos"].map(l => (
                            <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#c9a84c"} onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.6)"}>{l}</div>
                        ))}
                    </div>
                    <div>
                        <h4 style={{ color: "white", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>Coopératives</h4>
                        {cooperativesData.map(c => (
                            <div key={c.id} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }} onMouseOver={e => e.target.style.color = "#c9a84c"} onMouseOut={e => e.target.style.color = "rgba(255,255,255,0.6)"}>{c.name}</div>
                        ))}
                    </div>
                    <div>
                        <h4 style={{ color: "white", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>Contact</h4>
                        {["📍 Marrakech, Maroc","📞 +212 528 000 000","✉️ contact@E-beldi.ma","🕐 Lun-Ven 9h-18h"].map(l => (
                            <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10 }}>{l}</div>
                        ))}
                    </div>
                </div>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 30, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11 }}>© 2025 E-beldi. Tous droits réservés.</span>
                    <div style={{ display: "flex", gap: 20 }}>
                        {["CGV","Confidentialité","Mentions Légales"].map(l => (
                            <span key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, cursor: "pointer" }}>{l}</span>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}