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
            { id: 101, name: "Huile d'Argan Pure", price: 120, unit: "100ml", category: "Huiles", image: "https://plus.unsplash.com/premium_photo-1739831740991-7c37ce2a5d89?q=80&w=687&auto=format&fit=crop", stock: 50 },
            { id: 102, name: "Savon Argan & Rose", price: 45, unit: "pièce", category: "Cosmétiques", image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", stock: 80 },
            { id: 103, name: "Crème Visage Argan", price: 180, unit: "50ml", category: "Cosmétiques", image: "https://media.istockphoto.com/id/182797917/fr/photo/lhuile-dolive-cr%C3%A8me-pour-le-visage.webp?a=1&b=1&s=612x612&w=0&k=20&c=q-jHlN8Iq1wPMrvCfHwvwsSyKx0CxqMZ6fW_KdGwX-s=", stock: 30 },
            { id: 104, name: "Amlou Traditionnel", price: 85, unit: "250g", category: "Argan", image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&q=80", stock: 45 },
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
        coverImage: "https://images.unsplash.com/photo-1740168254713-1e8695f89ffe?w=600&auto=format&fit=crop&q=60",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Nos 32 artisanes tissent des tapis berbères authentiques à la main depuis plus de 20 ans, perpétuant un art millénaire avec des laines naturelles teintées à base de plantes.",
        members: 32,
        founded: 2003,
        phone: "+212 524 234 567",
        email: "tapis.atlas@coop.ma",
        address: "Médina de Marrakech, Souk des tapis",
        mapsLink: "https://maps.google.com/?q=31.6295,-7.9811",
        products: [
            { id: 201, name: "Tapis Berbère 120x80", price: 850, unit: "pièce", category: "Tapis", image: "https://images.unsplash.com/photo-1723136240443-0ddeda3284eb?w=600&auto=format&fit=crop&q=60", stock: 12 },
            { id: 202, name: "Coussin Brodé", price: 220, unit: "pièce", category: "Textile", image: "https://plus.unsplash.com/premium_photo-1670256539401-ca1166876a26?q=80&w=687&auto=format&fit=crop", stock: 25 },
            { id: 203, name: "Sac Berbère", price: 380, unit: "pièce", category: "Artisanat", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", stock: 18 },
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
        image: "https://images.unsplash.com/photo-1560076649-950a9ef4a860?q=80&w=1170&auto=format&fit=crop",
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
            { id: 301, name: "Safran Pur Grade 1", price: 250, unit: "1g", category: "Safran", image: "https://media.istockphoto.com/id/1169813183/photo/saffron.jpg?s=2048x2048&w=is&k=20&c=cK2jzercfG8GlkCdnL_frVIl4snA1SWfo7h4TuHcPZU=", stock: 100 },
            { id: 302, name: "Thé au Safran", price: 95, unit: "50g", category: "Épices", image: "https://plus.unsplash.com/premium_photo-1731696604758-e7bb870ab222?q=80&w=1170&auto=format&fit=crop", stock: 60 },
            { id: 303, name: "Miel & Safran", price: 145, unit: "200g", category: "Bio", image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&q=80", stock: 35 },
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
        image: "https://images.unsplash.com/photo-1553523292-1140e57d4f87?q=80&w=1170&auto=format&fit=crop",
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
            { id: 401, name: "Tajine Décoratif", price: 320, unit: "pièce", category: "Poterie", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAH51YSCxuTvM7J4DlRu_wnIZ0a1hGn5AcGA&s", stock: 20 },
            { id: 402, name: "Bol Zellige", price: 180, unit: "pièce", category: "Décoration", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROAnHyeqEgDwIgY9invKTELH4nmFMa66FLXg&s", stock: 40 },
            { id: 403, name: "Vase Peint", price: 420, unit: "pièce", category: "Artisanat", image: "https://www.proantic.com/galerie/galerie-styles-et-chine/img/1138332-main-646e27a04d942.jpg", stock: 15 },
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
        name: "Assil",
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
    { name: "Hôtel La Mamounia", type: "Hôtel 5★", description: "Fournisseur officiel en produits artisanaux et cosmétiques argan", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
    { name: "Four Seasons Marrakech", type: "Hôtel 5★", description: "Produits bien-être dans les suites et spa", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80" },
    { name: "VisitMarrakech", type: "Tourisme", description: "Coffrets cadeaux pour clients VIP et événements", image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=400&q=80" },
    { name: "Air Arabia", type: "Compagnie Aérienne", description: "Boutique duty-free et cadeaux d'entreprise", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80" },
];

const faqData = [
    { q: "Comment passer une commande ?", a: "Naviguez vers la coopérative de votre choix, sélectionnez vos produits et ajoutez-les au panier. Choisissez ensuite votre mode de livraison lors du checkout." },
    { q: "Quels sont les délais de livraison ?", a: "La livraison standard prend 3-5 jours ouvrables. La livraison express est disponible sous 24-48h pour les grandes villes." },
    { q: "Puis-je commander des produits personnalisés ?", a: "Oui ! Chaque page de coopérative dispose d'un formulaire de contact pour les commandes personnalisées." },
    { q: "Les produits sont-ils certifiés ?", a: "Oui, toutes nos coopératives sont certifiées par le Ministère de l'Agriculture marocain." },
    { q: "Comment soutenir les coopératives ?", a: "En achetant directement sur notre plateforme, vous garantissez que 85% du prix va directement aux artisanes." },
    { q: "Quels modes de paiement sont acceptés ?", a: "Nous acceptons les cartes bancaires (Visa, Mastercard), le virement bancaire, et le paiement à la livraison pour le Maroc." },
];

// ============================================================
// SUBSCRIPTION PLANS DATA
// ============================================================
const subscriptionPlans = {
    cooperatives: [
        {
            id: "coop-starter",
            name: "Starter",
            nameAr: "بداية",
            price: 100,
            period: "an",
            color: "#c9a84c",
            gradient: "linear-gradient(135deg, #e8d5a3, #c9a84c)",
            icon: "",
            badge: null,
            description: "Parfait pour les coopératives qui débutent leur présence en ligne.",
            features: [
                { label: "1 page coopérative personnalisée", included: true },
                { label: "Jusqu'à 10 produits listés", included: true },
                { label: "Formulaire de contact intégré", included: true },
                { label: "Apparition sur la carte interactive", included: true },
                { label: "Tableau de bord basique", included: true },
                { label: "Support par email", included: true },
                { label: "Coffrets multi-coopératives", included: false },
                { label: "Badge « Certifiée »", included: false },
                { label: "Mise en avant page d'accueil", included: false },
                { label: "Statistiques avancées", included: false },
                { label: "Manager dédié", included: false },
            ]
        },
        {
            id: "coop-pro",
            name: "Artisane Pro",
            nameAr: "محترفة",
            price: 250,
            period: "an",
            color: "#c4622d",
            gradient: "linear-gradient(135deg, #e8a87c, #c4622d)",
            icon: "",
            badge: "Populaire",
            description: "La solution complète pour développer votre coopérative et augmenter vos ventes.",
            features: [
                { label: "1 page coopérative personnalisée", included: true },
                { label: "Produits illimités", included: true },
                { label: "Formulaire de contact intégré", included: true },
                { label: "Apparition sur la carte interactive", included: true },
                { label: "Tableau de bord avancé", included: true },
                { label: "Support prioritaire (chat + email)", included: true },
                { label: "Participation aux coffrets multi-coopératives", included: true },
                { label: "Badge « Certifiée »", included: true },
                { label: "Mise en avant page d'accueil (1×/mois)", included: true },
                { label: "Statistiques avancées & rapports", included: true },
                { label: "Manager dédié", included: false },
            ]
        },
    ],
    particuliers: [
        {
            id: "part-free",
            name: "Découverte-Atlas",
            nameAr: "اكتشاف",
            price: 0,
            period: "mois",
            color: "#4a6741",
            gradient: "linear-gradient(135deg, #a8c4a2, #4a6741)",
            icon: "",
            badge: "Gratuit",
            description: "Explorez le monde des coopératives marocaines sans engagement.",
            features: [
                { label: "Accès à toutes les coopératives", included: true },
                { label: "Commandes illimitées", included: true },
                { label: "Suivi de commande basique", included: true },
                { label: "Liste de favoris (5 max)", included: true },
                { label: "Livraison standard", included: true },
                { label: "Accès aux coffrets", included: false },
                { label: "Livraison express offerte", included: false },
                { label: "Réductions exclusives membres", included: false },
                { label: "Accès early aux nouveautés", included: false },
                { label: "Programme de fidélité", included: false },
            ]
        },
        {
            id: "part-premium",
            name: "Beldi Premium",
            nameAr: "بلدي بريميوم",
            price: 80,
            period: "mois",
            color: "#c9a84c",
            gradient: "linear-gradient(135deg, #e8d5a3, #8b6914)",
            icon: "",
            badge: "Recommandé",
            description: "Vivez l'expérience E-beldi dans toute sa richesse avec des avantages exclusifs.",
            features: [
                { label: "Accès à toutes les coopératives", included: true },
                { label: "Commandes illimitées", included: true },
                { label: "Suivi de commande en temps réel", included: true },
                { label: "Liste de favoris illimitée", included: true },
                { label: "Livraison standard", included: true },
                { label: "Accès prioritaire aux coffrets", included: true },
                { label: "1 livraison express offerte/mois", included: true },
                { label: "Réductions exclusives (−10%)", included: true },
                { label: "Accès early aux nouveautés", included: true },
                { label: "Programme de fidélité Gold", included: true },
            ]
        },
    ],
    hospitality: [
        {
            id: "hotel-essentiel",
            name: "creat-bladi",
            nameAr: "أساسي",
            price: 15000,
            period: "mois",
            color: "#7a5c3e",
            gradient: "linear-gradient(135deg, #c4a882, #7a5c3e)",
            icon: "",
            badge: null,
            description: "Pour les établissements souhaitant offrir une touche artisanale authentique à leurs clients.",
            features: [
                { label: "Catalogue produits B2B dédié", included: true },
                { label: "Commandes groupées (min 10 unités)", included: true },
                { label: "Prix grossiste (−15%)", included: true },
                { label: "Livraison hebdomadaire programmée", included: true },
                { label: "Facturation mensuelle simplifiée", included: true },
                { label: "2 coopératives partenaires", included: true },
                { label: "Personnalisation emballage logo", included: false },
                { label: "Account manager dédié", included: false },
                { label: "Visite coopérative pour vos clients", included: false },
                { label: "Expériences immersives sur site", included: false },
                { label: "Programme co-branding", included: false },
            ]
        },
        {
            id: "hotel-prestige",
            name: "Prestige-Atlas",
            nameAr: "مرموق",
            price: 28000,
            period: "mois",
            color: "#c9a84c",
            gradient: "linear-gradient(135deg, #e8d5a3, #c9a84c)",
            icon: "",
            badge: "Populaire",
            description: "L'alliance parfaite entre luxe hôtelier et authenticité artisanale marocaine.",
            features: [
                { label: "Catalogue produits B2B dédié", included: true },
                { label: "Commandes groupées (min 5 unités)", included: true },
                { label: "Prix grossiste (−25%)", included: true },
                { label: "Livraison bi-hebdomadaire programmée", included: true },
                { label: "Facturation mensuelle simplifiée", included: true },
                { label: "Toutes les coopératives partenaires", included: true },
                { label: "Personnalisation emballage logo", included: true },
                { label: "Account manager dédié", included: true },
                { label: "Visite coopérative pour vos clients", included: true },
                { label: "Expériences immersives sur site", included: false },
                { label: "Programme co-branding", included: false },
            ]
        },
        {
            id: "hotel-hemma",
            name: "lhemma",
            nameAr: "حصري",
            price: 49000,
            period: "mois",
            color: "#1a1208",
            gradient: "linear-gradient(135deg, #4a3520, #1a1208)",
            icon: "",
            badge: "Exclusif",
            description: "Une expérience sur-mesure pour les palaces et établissements 5 étoiles qui souhaitent se distinguer.",
            features: [
                { label: "Catalogue produits B2B dédié", included: true },
                { label: "Commandes sur mesure (sans minimum)", included: true },
                { label: "Prix grossiste (−35%)", included: true },
                { label: "Livraison quotidienne disponible", included: true },
                { label: "Facturation et comptabilité dédiées", included: true },
                { label: "Toutes les coopératives + accès exclusifs", included: true },
                { label: "Personnalisation complète emballage & produits", included: true },
                { label: "Account manager & équipe dédiés", included: true },
                { label: "Visites coopératives VIP pour clients", included: true },
                { label: "Expériences immersives sur site (ateliers)", included: true },
                { label: "Programme co-branding & storytelling", included: true },
            ]
        },
    ]
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
    const [page, setPage] = useState("home");
    const [selectedCooperative, setSelectedCooperative] = useState(null);
    const [userType, setUserType] = useState(null);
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
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        .fade-in { animation: fadeIn 0.6s ease forwards; }
        .map-pin { cursor: pointer; transition: all 0.3s; }
        .map-pin:hover { transform: scale(1.3); }
        .product-card:hover { transform: translateY(-5px); box-shadow: 0 15px 40px rgba(26,18,8,0.15); }
        .nav-link { cursor: pointer; font-family: 'Montserrat', sans-serif; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: var(--dark); transition: color 0.3s; padding: 4px 0; position: relative; }
        .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 1px; background: var(--gold); transition: width 0.3s; }
        .nav-link:hover::after { width: 100%; }
        .nav-link:hover { color: var(--gold); }
        .tag { display: inline-block; background: var(--gold-light); color: var(--gold-dark); padding: 4px 12px; font-family: 'Montserrat', sans-serif; font-size: 11px; letter-spacing: 1px; font-weight: 500; }
        .plan-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .plan-card:hover { transform: translateY(-8px); }
        .check-yes { color: #4a6741; font-size: 14px; }
        .check-no { color: #ccc; font-size: 14px; }
        scrollbar-width: thin;
      `}</style>

            {notification && (
                <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, background: notification.type === "success" ? "#4a6741" : "#c0392b", color: "white", padding: "14px 24px", fontFamily: "'Montserrat', sans-serif", fontSize: 13, boxShadow: "0 8px 30px rgba(0,0,0,0.2)", animation: "slideIn 0.3s ease" }}>
                    {notification.type === "success" ? "✓ " : "✗ "}{notification.msg}
                </div>
            )}

            <Navbar page={page} navigateTo={navigateTo} cartCount={cartCount} setShowCart={setShowCart} isLoggedIn={isLoggedIn} setAuthModal={setAuthModal} userType={userType} />

            {page === "home" && <HomePage navigateTo={navigateTo} />}
            {page === "map" && <MapPage cooperatives={filteredCoops} allCategories={allCategories} filterCategory={filterCategory} setFilterCategory={setFilterCategory} searchQuery={searchQuery} setSearchQuery={setSearchQuery} navigateTo={navigateTo} />}
            {page === "cooperative" && selectedCooperative && <CooperativePage coop={selectedCooperative} addToCart={addToCart} navigateTo={navigateTo} showNotif={showNotif} />}
            {page === "packages" && <PackagesPage packages={packagesData} addToCart={addToCart} />}
            {page === "visibility" && <VisibilityPage clients={visibilityClients} />}
            {page === "about" && <AboutPage />}
            {page === "dashboard" && <CooperativeDashboard />}
            {page === "subscriptions" && <SubscriptionsPage showNotif={showNotif} setAuthModal={setAuthModal} />}

            {showCart && <CartPanel cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} cartTotal={cartTotal} setShowCart={setShowCart} showNotif={showNotif} />}
            <Chatbot show={showChatbot} setShow={setShowChatbot} faq={faqData} />
            {authModal && <AuthModal type={authModal} setAuthModal={setAuthModal} setIsLoggedIn={setIsLoggedIn} setUserType={setUserType} navigateTo={navigateTo} showNotif={showNotif} />}
        </div>
    );
}

// ============================================================
// NAVBAR — added "Abonnements" link
// ============================================================
function Navbar({ page, navigateTo, cartCount, setShowCart, isLoggedIn, setAuthModal, userType }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const h = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", h);
        return () => window.removeEventListener("scroll", h);
    }, []);

    return (
        <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: scrolled ? "rgba(250,247,242,0.97)" : "transparent", backdropFilter: scrolled ? "blur(10px)" : "none", borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none", transition: "all 0.4s", padding: "0 5%" }}>
            <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 75 }}>
                <div onClick={() => navigateTo("home")} style={{ cursor: "pointer", display: "flex", flexDirection: "column" }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: "#1a1208", letterSpacing: 3 }}>E-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
                    <div style={{ fontSize: 9, letterSpacing: 4, color: "#c9a84c", fontFamily: "'Montserrat',sans-serif", fontWeight: 400 }}>Le Maroc authentique, raconté par ses femmes.</div>
                </div>

                <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
                    {[["home","Accueil"],["map","Explorer"],["packages","Coffrets"],["subscriptions","Abonnements"],["visibility","Partenaires"],["about","À Propos"]].map(([p,l]) => (
                        <span key={p} onClick={() => navigateTo(p)} className="nav-link" style={{ color: page === p ? "#c9a84c" : undefined }}>
                            {l}
                        </span>
                    ))}
                </div>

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
// SUBSCRIPTIONS PAGE — NEW COMPONENT
// ============================================================
function SubscriptionsPage({ showNotif, setAuthModal }) {
    const [activeTab, setActiveTab] = useState("cooperatives");
    const [billingPeriod, setBillingPeriod] = useState("monthly"); // monthly | annual
    const [selectedPlan, setSelectedPlan] = useState(null);

    const tabs = [
        { id: "cooperatives", label: "Coopératives", icon: "🏪", desc: "Pour les artisanes & coopératives" },
        { id: "particuliers", label: "Particuliers", icon: "🛒", desc: "Pour les acheteurs individuels" },
        { id: "hospitality", label: "Hôtels & Spas", icon: "🏨", desc: "Pour les établissements professionnels" },
    ];

    const getPrice = (plan) => {
        if (plan.price === 0) return 0;
        // Cooperative plans are fixed annual — always show as-is
        if (plan.period === "an") return plan.price;
        if (billingPeriod === "annual") return Math.round(plan.price * 10); // 2 months free
        return plan.price;
    };

    const handleChoosePlan = (plan) => {
        setSelectedPlan(plan.id);
        showNotif(`Plan "${plan.name}" sélectionné ! Veuillez vous connecter pour continuer.`);
        setTimeout(() => setAuthModal("register"), 1500);
    };

    const currentPlans = subscriptionPlans[activeTab];

    return (
        <div style={{ paddingTop: 75, minHeight: "100vh" }}>
            {/* HERO */}
            <div style={{ background: "#1a1208", padding: "80px 5% 100px", textAlign: "center", position: "relative", overflow: "hidden" }}>
                {/* Decorative pattern */}
                <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "repeating-linear-gradient(45deg, #c9a84c 0, #c9a84c 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />

                <div style={{ position: "relative", zIndex: 1 }}>
                    <div className="section-subtitle" style={{ color: "#c9a84c" }}>Plans & Tarifs</div>
                    <h1 className="section-title" style={{ color: "white", marginBottom: 16 }}>Nos Abonnements</h1>
                    <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.8 }}>
                        Que vous soyez artisane, particulier ou établissement hôtelier, nous avons le plan idéal pour vous connecter à l'artisanat marocain authentique.
                    </p>

                    {/* BILLING TOGGLE */}
                    <div style={{ display: "inline-flex", background: "rgba(255,255,255,0.08)", borderRadius: 0, border: "1px solid rgba(201,168,76,0.3)", overflow: "hidden", marginBottom: 8 }}>
                        {[["monthly","Mensuel"],["annual","Annuel"]].map(([val, label]) => (
                            <button key={val} onClick={() => setBillingPeriod(val)} style={{ padding: "10px 28px", border: "none", background: billingPeriod === val ? "linear-gradient(135deg,#c9a84c,#8b6914)" : "transparent", color: billingPeriod === val ? "white" : "rgba(255,255,255,0.5)", fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 2, cursor: "pointer", transition: "all 0.3s" }}>
                                {label}
                            </button>
                        ))}
                    </div>
                    {billingPeriod === "annual" && (
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", letterSpacing: 2, marginBottom: 0 }}>
                            🎁 2 MOIS OFFERTS AVEC L'ABONNEMENT ANNUEL
                        </div>
                    )}
                </div>

                {/* TAB SELECTOR — overlapping bottom */}
                <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 50, position: "relative", zIndex: 2, flexWrap: "wrap" }}>
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: "16px 28px", border: `2px solid ${activeTab === tab.id ? "#c9a84c" : "rgba(201,168,76,0.25)"}`, background: activeTab === tab.id ? "rgba(201,168,76,0.15)" : "rgba(255,255,255,0.04)", color: activeTab === tab.id ? "#e8d5a3" : "rgba(255,255,255,0.5)", fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 2, cursor: "pointer", transition: "all 0.3s", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, minWidth: 180 }}>
                            <span style={{ fontSize: 24 }}>{tab.icon}</span>
                            <span style={{ fontWeight: 600 }}>{tab.label}</span>
                            <span style={{ fontSize: 10, opacity: 0.7, fontWeight: 400 }}>{tab.desc}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* PLANS GRID */}
            <div style={{ background: "#faf7f2", padding: "80px 5%" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: `repeat(${currentPlans.length}, 1fr)`, gap: 30, alignItems: "stretch" }}>
                        {currentPlans.map((plan, idx) => (
                            <PlanCard
                                key={plan.id}
                                plan={plan}
                                price={getPrice(plan)}
                                billingPeriod={billingPeriod}
                                isSelected={selectedPlan === plan.id}
                                onChoose={() => handleChoosePlan(plan)}
                                isPopular={!!plan.badge && plan.badge !== "Gratuit" && plan.badge !== "Exclusif"}
                            />
                        ))}
                    </div>

                    {/* CATEGORY SPECIFIC INFO */}
                    {activeTab === "cooperatives" && (
                        <div style={{ marginTop: 60, background: "white", padding: "40px 48px", borderLeft: "4px solid #c9a84c", boxShadow: "0 4px 30px rgba(0,0,0,0.06)" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                                <div>
                                    <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", marginBottom: 12 }}>🌿 Pourquoi nous rejoindre ?</h3>
                                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.9 }}>
                                        En rejoignant E-beldi, votre coopérative accède à une clientèle nationale et internationale. Vous gardez <strong style={{ color: "#c9a84c" }}>85% des revenus</strong> de chaque vente. Nos équipes vous accompagnent pour créer votre page et optimiser votre visibilité.
                                    </p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", marginBottom: 12 }}>📋 Comment s'inscrire ?</h3>
                                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                        {["Créez votre compte coopérative", "Choisissez votre plan d'abonnement", "Soumettez vos documents de certification", "Notre équipe valide et active votre page sous 48h"].map((step, i) => (
                                            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                                                <div style={{ width: 24, height: 24, background: "linear-gradient(135deg,#c9a84c,#8b6914)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat',sans-serif", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                                                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#555", paddingTop: 3 }}>{step}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "hospitality" && (
                        <div style={{ marginTop: 60 }}>
                            <div style={{ textAlign: "center", marginBottom: 40 }}>
                                <div className="section-subtitle">Services sur mesure</div>
                                <h2 style={{ fontSize: 32, fontWeight: 300, color: "#1a1208" }}>Ce que nous offrons aux établissements</h2>
                            </div>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
                                {[
                                    ["🎁","Emballage Personnalisé","Packaging à votre image avec logo et couleurs de votre établissement"],
                                    ["🚚","Livraison Programmée","Livraisons régulières selon vos besoins, directement en stock ou en chambre"],
                                    ["👩‍🎨","Ateliers Artisanaux","Organisez des ateliers de découverte pour vos clients dans nos coopératives"],
                                    ["📊","Reporting Mensuel","Rapport détaillé sur vos approvisionnements et l'impact social de vos achats"],
                                ].map(([icon, title, desc]) => (
                                    <div key={title} style={{ background: "white", padding: "28px 24px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", borderTop: "3px solid #c9a84c" }}>
                                        <div style={{ fontSize: 36, marginBottom: 12 }}>{icon}</div>
                                        <h4 style={{ fontSize: 16, fontWeight: 500, color: "#1a1208", marginBottom: 10 }}>{title}</h4>
                                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "particuliers" && (
                        <div style={{ marginTop: 60, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
                            {[
                                ["💛","Soutien Direct","Chaque achat va directement à l'artisane. Pas d'intermédiaire abusif."],
                                ["🌱","Impact Positif","Vous contribuez à l'autonomisation économique des femmes rurales marocaines."],
                                ["🎯","Authenticité Garantie","Tous nos produits sont certifiés et fabriqués selon les méthodes traditionnelles."],
                            ].map(([icon, title, desc]) => (
                                <div key={title} style={{ background: "white", padding: "28px", display: "flex", gap: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                                    <div style={{ fontSize: 32, flexShrink: 0 }}>{icon}</div>
                                    <div>
                                        <h4 style={{ fontSize: 17, fontWeight: 400, color: "#1a1208", marginBottom: 8 }}>{title}</h4>
                                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* FAQ */}
            <div style={{ background: "#1a1208", padding: "80px 5%" }}>
                <div style={{ maxWidth: 900, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 50 }}>
                        <div className="section-subtitle" style={{ color: "#c9a84c" }}>Questions Fréquentes</div>
                        <h2 className="section-title" style={{ color: "white" }}>FAQ Abonnements</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {[
                            ["Puis-je changer de plan ?", "Oui, vous pouvez upgrader ou downgrader votre plan à tout moment. Le changement prend effet au prochain cycle de facturation."],
                            ["Y a-t-il une période d'essai ?", "Oui! Chaque plan payant bénéficie d'un essai gratuit de 14 jours, sans carte bancaire requise."],
                            ["Comment se passe la facturation annuelle ?", "Avec l'abonnement annuel, vous payez 10 mois et bénéficiez de 2 mois offerts. La facturation se fait en une seule fois."],
                            ["Les établissements peuvent-ils personnaliser les produits ?", "Oui, les plans Prestige et Signature pour les établissements incluent la personnalisation complète des emballages et produits."],
                            ["Comment résilier ?", "Vous pouvez résilier à tout moment depuis votre espace membre. L'accès reste actif jusqu'à la fin de la période payée."],
                        ].map(([q, a], i) => (
                            <FaqItem key={i} q={q} a={a} />
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div style={{ background: "linear-gradient(135deg, #c9a84c, #8b6914)", padding: "80px 5%", textAlign: "center" }}>
                <h2 style={{ fontSize: 36, fontWeight: 300, color: "white", marginBottom: 16, letterSpacing: 2 }}>Prêt à rejoindre la communauté ?</h2>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.8)", maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.8 }}>
                    Rejoignez des centaines de coopératives, particuliers et établissements qui font confiance à E-beldi.
                </p>
                <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                    <button onClick={() => setAuthModal("register")} style={{ background: "white", color: "#8b6914", border: "none", padding: "15px 40px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, fontWeight: 600, letterSpacing: 2, cursor: "pointer", transition: "all 0.3s" }} onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseOut={e => e.currentTarget.style.transform = "none"}>
                        COMMENCER GRATUITEMENT
                    </button>
                    <button style={{ background: "transparent", color: "white", border: "2px solid rgba(255,255,255,0.7)", padding: "14px 39px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, letterSpacing: 2, cursor: "pointer" }}>
                        NOUS CONTACTER
                    </button>
                </div>
            </div>

            <Footer navigateTo={() => {}} />
        </div>
    );
}

// ============================================================
// PLAN CARD COMPONENT
// ============================================================
function PlanCard({ plan, price, billingPeriod, isSelected, onChoose, isPopular }) {
    return (
        <div className="plan-card" style={{ background: "white", display: "flex", flexDirection: "column", position: "relative", boxShadow: isPopular ? "0 20px 60px rgba(201,168,76,0.25)" : "0 4px 30px rgba(26,18,8,0.08)", border: isPopular ? "2px solid #c9a84c" : "1px solid rgba(232,220,200,0.8)", overflow: "hidden" }}>
            {/* Popular badge */}
            {plan.badge && (
                <div style={{ position: "absolute", top: 0, right: 0, background: plan.badge === "Exclusif" ? "#1a1208" : plan.badge === "Gratuit" ? "#4a6741" : "linear-gradient(135deg,#c9a84c,#8b6914)", color: "white", padding: "6px 16px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
                    {plan.badge}
                </div>
            )}

            {/* Header */}
            <div style={{ padding: "36px 32px 28px", background: plan.gradient, position: "relative" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{plan.icon}</div>
                <h3 style={{ fontSize: 26, fontWeight: 400, color: plan.id.includes("signature") || plan.id.includes("free") ? "white" : "#1a1208", letterSpacing: 1, marginBottom: 4 }}>{plan.name}</h3>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 3, color: plan.id.includes("signature") ? "rgba(255,255,255,0.7)" : "rgba(26,18,8,0.5)", textTransform: "uppercase", marginBottom: 20 }}>{plan.nameAr}</div>

                {/* Price */}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
                    {price === 0 ? (
                        <span style={{ fontSize: 42, fontWeight: 600, color: plan.id.includes("signature") ? "white" : "#1a1208", lineHeight: 1 }}>Gratuit</span>
                    ) : (
                        <>
                            <span style={{ fontSize: 42, fontWeight: 600, color: plan.id.includes("signature") ? "white" : "#1a1208", lineHeight: 1 }}>{price}</span>
                            <div style={{ paddingBottom: 6 }}>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: plan.id.includes("signature") ? "rgba(255,255,255,0.8)" : "rgba(26,18,8,0.6)", fontWeight: 600 }}>MAD</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: plan.id.includes("signature") ? "rgba(255,255,255,0.5)" : "rgba(26,18,8,0.4)" }}>/{plan.period === "an" ? "an" : billingPeriod === "annual" ? "an" : "mois"}</div>
                            </div>
                        </>
                    )}
                </div>
                {plan.period === "an" && (
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: plan.id.includes("signature") ? "rgba(255,255,255,0.7)" : "rgba(26,18,8,0.5)", marginTop: 6, display: "flex", alignItems: "center", gap: 4 }}>
                        <span style={{ color: "#4a6741", fontSize: 12 }}>✓</span> Tarif annuel fixe · sans engagement mensuel
                    </div>
                )}
                {billingPeriod === "annual" && price > 0 && plan.period !== "an" && (
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: plan.id.includes("signature") ? "rgba(255,255,255,0.7)" : "rgba(26,18,8,0.5)", marginTop: 6 }}>
                        soit {Math.round(price / 10)} MAD/mois · 2 mois offerts
                    </div>
                )}
            </div>

            {/* Description */}
            <div style={{ padding: "20px 32px", borderBottom: "1px solid #f0ebe2" }}>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{plan.description}</p>
            </div>

            {/* Features */}
            <div style={{ padding: "24px 32px", flex: 1 }}>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 2, color: "#c9a84c", textTransform: "uppercase", marginBottom: 16 }}>INCLUS</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {plan.features.map((f, i) => (
                        <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                            <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>
                                {f.included ? "✓" : "✗"}
                            </span>
                            <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: f.included ? "#333" : "#bbb", lineHeight: 1.4 }}>{f.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div style={{ padding: "24px 32px" }}>
                <button onClick={onChoose} style={{
                    width: "100%", padding: "14px", border: "none",
                    background: isPopular ? "linear-gradient(135deg,#c9a84c,#8b6914)" : plan.id.includes("signature") ? "#1a1208" : plan.id.includes("free") ? "transparent" : "transparent",
                    color: isPopular ? "white" : plan.id.includes("free") ? "#4a6741" : "#1a1208",
                    border: isPopular ? "none" : `2px solid ${plan.id.includes("free") ? "#4a6741" : plan.id.includes("signature") ? "#1a1208" : "#c9a84c"}`,
                    fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s"
                }}
                    onMouseOver={e => { if (!isPopular) { e.currentTarget.style.background = plan.id.includes("signature") ? "#2d1f0a" : "#c9a84c"; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = "transparent"; } }}
                    onMouseOut={e => { if (!isPopular) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = plan.id.includes("free") ? "#4a6741" : "#1a1208"; e.currentTarget.style.borderColor = plan.id.includes("free") ? "#4a6741" : plan.id.includes("signature") ? "#1a1208" : "#c9a84c"; } }}
                >
                    {price === 0 ? "Commencer Gratuitement" : plan.badge === "Exclusif" ? "Nous Contacter" : "Choisir ce Plan"}
                </button>
            </div>
        </div>
    );
}

// ============================================================
// FAQ ITEM
// ============================================================
function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{ border: "1px solid rgba(201,168,76,0.2)", overflow: "hidden" }}>
            <div onClick={() => setOpen(!open)} style={{ padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", background: open ? "rgba(201,168,76,0.08)" : "rgba(255,255,255,0.04)", transition: "all 0.3s" }}>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: open ? "#c9a84c" : "rgba(255,255,255,0.8)", fontWeight: open ? 600 : 400 }}>{q}</span>
                <span style={{ color: "#c9a84c", fontSize: 18, transition: "transform 0.3s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
            </div>
            {open && (
                <div style={{ padding: "16px 24px 20px", background: "rgba(255,255,255,0.03)", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>{a}</p>
                </div>
            )}
        </div>
    );
}

// ============================================================
// HOME PAGE
// ============================================================
function HomePage({ navigateTo }) {
    return (
        <div>
            {/* HERO */}
            <div style={{ height: "100vh", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "url('https://www.undp.org/sites/g/files/zskgke326/files/2022-05/Capsule_08_Still004.jpg') center/cover", filter: "brightness(0.55)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(26,18,8,0.6) 0%, rgba(201,168,76,0.15) 100%)" }} />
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
                            <button onClick={() => navigateTo("map")} className="btn-gold" style={{ fontSize: 13, padding: "16px 40px" }}>Explorer la Carte</button>
                            <button onClick={() => navigateTo("subscriptions")} className="btn-outline" style={{ fontSize: 13, padding: "15px 39px", borderColor: "rgba(201,168,76,0.7)", color: "#e8d5a3" }}>Voir les Abonnements</button>
                        </div>
                    </div>
                </div>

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
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>
                    <div style={{ position: "relative", paddingBottom: "45%", height: 0, overflow: "hidden", maxWidth: 900, margin: "0 auto", border: "1px solid rgba(201,168,76,0.3)" }}>
                        <iframe style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }} src="https://www.youtube.com/embed/Nqinx6BRhmI?autoplay=0&rel=0" title="Le travail des femmes coopératives" allowFullScreen />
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
                        {cooperativesData.map(coop => <CoopCard key={coop.id} coop={coop} navigateTo={navigateTo} />)}
                    </div>
                    <div style={{ textAlign: "center", marginTop: 50 }}>
                        <button onClick={() => navigateTo("map")} className="btn-gold">Explorer Toutes les Coopératives</button>
                    </div>
                </div>
            </div>

            {/* SUBSCRIPTIONS PREVIEW */}
            <div style={{ background: "#faf7f2", padding: "100px 5%", borderTop: "2px solid rgba(201,168,76,0.15)" }}>
                <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: 60 }}>
                        <div className="section-subtitle">Rejoignez-nous</div>
                        <h2 className="section-title">Nos Abonnements</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "#666", maxWidth: 500, margin: "0 auto" }}>
                            Plans adaptés pour les coopératives, particuliers et établissements hôteliers.
                        </p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30 }}>
                        {[
                            { icon: "🏪", title: "Coopératives", desc: "Développez votre visibilité en ligne et accédez à une clientèle mondiale.", price: "100 DH ou 250 DH / an", cta: "Voir les plans coopératives" },
                            { icon: "🛒", title: "Particuliers", desc: "Achetez directement auprès des artisanes avec des avantages exclusifs.", price: "Gratuit ou 79 MAD/mois", cta: "Voir les plans particuliers" },
                            { icon: "🏨", title: "Hôtels & Spas", desc: "Approvisionnement B2B, personnalisation et expériences immersives.", price: "dès 890 MAD/mois", cta: "Voir les plans hospitality" },
                        ].map(item => (
                            <div key={item.title} onClick={() => navigateTo("subscriptions")} style={{ background: "white", padding: "36px 28px", textAlign: "center", boxShadow: "0 4px 30px rgba(0,0,0,0.06)", cursor: "pointer", transition: "all 0.3s", borderTop: "3px solid #c9a84c" }} onMouseOver={e => e.currentTarget.style.transform = "translateY(-5px)"} onMouseOut={e => e.currentTarget.style.transform = "none"}>
                                <div style={{ fontSize: 44, marginBottom: 16 }}>{item.icon}</div>
                                <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", marginBottom: 12 }}>{item.title}</h3>
                                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7, marginBottom: 16 }}>{item.desc}</p>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, fontWeight: 600, color: "#c9a84c", marginBottom: 20 }}>{item.price}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", letterSpacing: 1 }}>{item.cta} →</div>
                            </div>
                        ))}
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
                        {packagesData.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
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
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, fontWeight: 600, color: "#3d2b1f", letterSpacing: 1 }}>{c.name}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", marginTop: 4 }}>{c.type}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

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
                    {coop.categories.slice(0,2).map(c => <span key={c} className="tag">{c}</span>)}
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

    const mapPoints = {
        "Agadir": { x: 18, y: 72 },
        "Marrakech": { x: 32, y: 58 },
        "Taroudant": { x: 22, y: 68 },
        "Fès": { x: 52, y: 32 },
    };

    return (
        <div style={{ paddingTop: 75, minHeight: "100vh", background: "#faf7f2" }}>
            <div style={{ background: "#1a1208", padding: "60px 5%", textAlign: "center" }}>
                <div className="section-subtitle" style={{ color: "#c9a84c" }}>Découvrir</div>
                <h1 className="section-title" style={{ color: "white" }}>Explorer les Coopératives</h1>
                <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                <div style={{ maxWidth: 700, margin: "20px auto 0", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
                    <input placeholder="Rechercher par nom, région, produit..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ flex: 1, minWidth: 250, padding: "14px 20px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(255,255,255,0.05)", color: "white", fontSize: 13, outline: "none" }} />
                    <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{ padding: "14px 20px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.1)", color: "#c9a84c", fontSize: 13, outline: "none", cursor: "pointer" }}>
                        {allCategories.map(c => <option key={c} value={c} style={{ background: "#1a1208" }}>{c}</option>)}
                    </select>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 0, maxWidth: "100%", height: "calc(100vh - 280px)" }}>
                <div style={{ position: "relative", background: "#e8dcc8", overflow: "hidden" }}>
                    <div style={{ width: "100%", height: "100%", position: "relative", backgroundImage: "url('https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&q=40')", backgroundSize: "cover", backgroundPosition: "center", filter: "sepia(40%) brightness(0.7)" }} />
                    <div style={{ position: "absolute", inset: 0, background: "rgba(232,220,200,0.6)" }} />
                    {cooperatives.map(coop => {
                        const pos = mapPoints[coop.region] || { x: 40, y: 50 };
                        const isHovered = hoveredCoop?.id === coop.id;
                        return (
                            <div key={coop.id} className="map-pin" style={{ position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`, transform: `translate(-50%,-50%) scale(${isHovered ? 1.3 : 1})`, zIndex: isHovered ? 10 : 1, transition: "all 0.3s" }} onMouseEnter={() => setHoveredCoop(coop)} onMouseLeave={() => setHoveredCoop(null)} onClick={() => navigateTo("cooperative", coop)}>
                                <div style={{ position: "relative" }}>
                                    <div style={{ width: 44, height: 44, borderRadius: "50% 50% 50% 0", background: isHovered ? "#c4622d" : "#c9a84c", transform: "rotate(-45deg)", border: "3px solid white", boxShadow: "0 4px 15px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <span style={{ transform: "rotate(45deg)", fontSize: 16 }}>🏪</span>
                                    </div>
                                    {isHovered && (
                                        <div style={{ position: "absolute", bottom: 55, left: "50%", transform: "translateX(-50%)", background: "white", padding: "12px 16px", minWidth: 180, boxShadow: "0 8px 30px rgba(0,0,0,0.2)", zIndex: 20, animation: "fadeIn 0.2s ease" }}>
                                            <img src={coop.image} alt="" style={{ width: "100%", height: 80, objectFit: "cover", marginBottom: 8 }} />
                                            <div style={{ fontWeight: 500, fontSize: 14, color: "#1a1208" }}>{coop.name}</div>
                                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", marginTop: 2 }}>{coop.region}</div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                    <div style={{ position: "absolute", bottom: 20, left: 20, background: "rgba(255,255,255,0.9)", padding: "12px 16px" }}>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, fontWeight: 600, color: "#1a1208", marginBottom: 8, letterSpacing: 1 }}>LÉGENDE</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 12, height: 12, background: "#c9a84c", borderRadius: "50%" }} /><span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#666" }}>Coopérative</span></div>
                    </div>
                </div>
                <div style={{ overflowY: "auto", background: "white", borderLeft: "1px solid rgba(201,168,76,0.2)" }}>
                    <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid #f0ebe2" }}>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#666", letterSpacing: 1 }}>{cooperatives.length} coopérative{cooperatives.length > 1 ? "s" : ""} trouvée{cooperatives.length > 1 ? "s" : ""}</div>
                    </div>
                    {cooperatives.map(coop => (
                        <div key={coop.id} onClick={() => navigateTo("cooperative", coop)} style={{ padding: "16px 20px", borderBottom: "1px solid #f0ebe2", cursor: "pointer", transition: "all 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#faf7f2"} onMouseOut={e => e.currentTarget.style.background = "white"}>
                            <div style={{ display: "flex", gap: 14 }}>
                                <img src={coop.image} alt="" style={{ width: 70, height: 70, objectFit: "cover", flexShrink: 0 }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 1, marginBottom: 3 }}>{coop.region}</div>
                                    <div style={{ fontSize: 16, fontWeight: 400, color: "#1a1208", marginBottom: 6 }}>{coop.name}</div>
                                    <div style={{ display: "flex", gap: 2 }}>
                                        {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "#ddd", fontSize: 11 }}>★</span>)}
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
            <div style={{ height: 500, position: "relative", overflow: "hidden" }}>
                <img src={coop.coverImage} alt={coop.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(26,18,8,0.8) 100%)" }} />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "40px 5%" }}>
                    <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
                        <div>
                            <button onClick={() => navigateTo("map")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>← RETOUR À LA CARTE</button>
                            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                                {coop.categories.map(c => <span key={c} className="tag">{c}</span>)}
                            </div>
                            <h1 style={{ fontSize: "clamp(28px,4vw,52px)", fontWeight: 300, color: "white", letterSpacing: 2 }}>{coop.name}</h1>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#e8d5a3", marginTop: 8, letterSpacing: 2 }}>📍 {coop.region} · Fondée en {coop.founded} · {coop.members} artisanes</div>
                        </div>
                        <a href={coop.mapsLink} target="_blank" rel="noreferrer" className="btn-gold" style={{ textDecoration: "none", display: "inline-block" }}>📍 Voir sur Google Maps</a>
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 5%" }}>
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

                <div style={{ borderBottom: "1px solid rgba(201,168,76,0.3)", display: "flex", gap: 0, marginBottom: 50 }}>
                    {[["products","Nos Produits"],["reviews","Avis Clients"],["contact","Contact & Commande Personnalisée"]].map(([tab,label]) => (
                        <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "16px 32px", border: "none", background: "none", borderBottom: activeTab === tab ? "2px solid #c9a84c" : "2px solid transparent", color: activeTab === tab ? "#c9a84c" : "#666", fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s" }}>
                            {label}
                        </button>
                    ))}
                </div>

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
                            {filteredProducts.map(product => <ProductCard key={product.id} product={product} onAdd={() => addToCart(product, coop)} />)}
                        </div>
                    </div>
                )}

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

                {activeTab === "contact" && (
                    <div style={{ paddingBottom: 80, maxWidth: 700 }}>
                        <h3 style={{ fontSize: 28, fontWeight: 300, color: "#1a1208", marginBottom: 12 }}>Commande Personnalisée</h3>
                        {showContactSuccess && <div style={{ background: "#4a6741", color: "white", padding: "20px 24px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, marginBottom: 20 }}>✓ Votre message a été envoyé !</div>}
                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            <input value={contactForm.name} onChange={e => setContactForm({...contactForm, name: e.target.value})} placeholder="Votre nom" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", background: "white", fontSize: 14, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                            <input value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} placeholder="Votre email" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", background: "white", fontSize: 14, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                            <textarea value={contactForm.message} onChange={e => setContactForm({...contactForm, message: e.target.value})} placeholder="Décrivez votre projet..." rows={5} style={{ padding: "14px 18px", border: "1px solid #e8dcc8", background: "white", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "'Montserrat',sans-serif" }} />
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
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: product.stock > 10 ? "#4a6741" : "#c4622d" }}>{product.stock > 0 ? `${product.stock} en stock` : "Épuisé"}</span>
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
            </div>
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 5%" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(350px,1fr))", gap: 40 }}>
                    {packages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} large onAdd={() => addToCart({ id: pkg.id, name: pkg.name, price: pkg.price, unit: "coffret", image: pkg.image, stock: 10 }, { name: "E-beldi" })} />)}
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
                <div style={{ position: "absolute", top: 12, right: 12, background: "#c9a84c", color: "white", padding: "4px 12px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: 1 }}>{pkg.badge}</div>
            </div>
            <div style={{ padding: large ? "28px" : "20px" }}>
                <h3 style={{ fontSize: large ? 24 : 18, fontWeight: 400, color: large ? "#1a1208" : "white", marginBottom: 10 }}>{pkg.name}</h3>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: large ? "#666" : "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 16 }}>{pkg.description}</p>
                <div style={{ marginBottom: 16 }}>
                    {pkg.items.map(item => <div key={item} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: large ? "#555" : "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}><span style={{ color: "#c9a84c" }}>✦</span> {item}</div>)}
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
            </div>
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 5%" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 30 }}>
                    {clients.map(c => (
                        <div key={c.name} className="card-shadow" style={{ background: "white", overflow: "hidden" }}>
                            <img src={c.image} alt={c.name} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                            <div style={{ padding: "24px" }}>
                                <div style={{ fontSize: 18, fontWeight: 400, color: "#1a1208", marginBottom: 4 }}>{c.name}</div>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", letterSpacing: 1, marginBottom: 10 }}>{c.type}</div>
                                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.7 }}>{c.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ background: "#1a1208", padding: "60px", textAlign: "center", marginTop: 60 }}>
                    <h2 style={{ fontSize: 36, fontWeight: 300, color: "white", marginBottom: 20 }}>Devenez Partenaire</h2>
                    <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.8 }}>
                        Vous gérez un hôtel, restaurant, spa ou boutique ? Approvisionnez-vous directement auprès de nos coopératives.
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
            <div style={{ height: 400, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "url('https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&q=60') center/cover", filter: "brightness(0.4)" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                    <div>
                        <div className="section-subtitle" style={{ color: "#c9a84c" }}>Notre Mission</div>
                        <h1 className="section-title" style={{ color: "white" }}>À Propos de E-beldi</h1>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
                    </div>
                </div>
            </div>
            <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 5%" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", marginBottom: 100 }}>
                    <div>
                        <div className="section-subtitle">Notre Vision</div>
                        <h2 style={{ fontSize: 40, fontWeight: 300, color: "#1a1208", marginBottom: 24 }}>Connecter les Artisanes au Monde</h2>
                        <div className="ornament"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "#555", lineHeight: 1.9 }}>E-beldi est née d'une conviction : les femmes artisanes du Maroc méritent une vitrine digitale à la hauteur de leur talent.</p>
                    </div>
                    <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" alt="" style={{ width: "100%", height: 400, objectFit: "cover" }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 30, marginBottom: 100 }}>
                    {[["🌿","Authenticité","Chaque produit est fabriqué selon des méthodes traditionnelles."],["💫","Équité","85% du prix de vente revient directement aux artisanes."],["🌍","Impact","Nous soutenons le développement durable et la préservation culturelle."]].map(([icon,title,desc]) => (
                        <div key={title} style={{ padding: "40px 30px", background: "white", textAlign: "center", boxShadow: "0 4px 30px rgba(0,0,0,0.06)", borderTop: "3px solid #c9a84c" }}>
                            <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
                            <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", marginBottom: 12 }}>{title}</h3>
                            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666", lineHeight: 1.8 }}>{desc}</p>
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
                <div style={{ background: "white", padding: "20px 0", height: "fit-content", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                    {[["products","📦 Mes Produits"],["orders","🛒 Commandes"],["stats","📊 Statistiques"],["profile","⚙️ Profil"],["location","📍 Localisation"]].map(([s,l]) => (
                        <div key={s} onClick={() => setActiveSection(s)} style={{ padding: "14px 24px", cursor: "pointer", background: activeSection === s ? "#faf7f2" : "white", borderLeft: activeSection === s ? "3px solid #c9a84c" : "3px solid transparent", fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: activeSection === s ? "#c9a84c" : "#555", letterSpacing: 1, transition: "all 0.2s" }}>{l}</div>
                    ))}
                </div>
                <div>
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
                            <div style={{ background: "white", padding: "28px", marginBottom: 24, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
                                <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 20 }}>Ajouter un Produit</h3>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: 12 }}>
                                    {[["name","Nom"],["price","Prix (MAD)"],["stock","Stock"],["category","Catégorie"]].map(([field,ph]) => (
                                        <input key={field} value={newProduct[field]} onChange={e => setNewProduct({...newProduct, [field]: e.target.value})} placeholder={ph} style={{ padding: "12px 16px", border: "1px solid #e8dcc8", fontSize: 13, outline: "none", fontFamily: "'Montserrat',sans-serif" }} />
                                    ))}
                                    <button onClick={addProduct} className="btn-gold" style={{ padding: "12px 24px", whiteSpace: "nowrap" }}>+ Ajouter</button>
                                </div>
                            </div>
                            <div style={{ background: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", overflow: "hidden" }}>
                                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                    <thead>
                                    <tr style={{ borderBottom: "2px solid #c9a84c" }}>
                                        {["Produit","Prix","Stock","Catégorie","Actions"].map(h => <th key={h} style={{ padding: "16px 20px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 2, color: "#c9a84c", textTransform: "uppercase" }}>{h}</th>)}
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {products.map((p, i) => (
                                        <tr key={p.id} style={{ borderBottom: "1px solid #f0ebe2", background: i % 2 === 0 ? "white" : "#faf7f2" }}>
                                            <td style={{ padding: "14px 20px", fontSize: 15, color: "#1a1208" }}>{p.name}</td>
                                            <td style={{ padding: "14px 20px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#c9a84c", fontWeight: 600 }}>{p.price} MAD</td>
                                            <td style={{ padding: "14px 20px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: p.stock > 10 ? "#4a6741" : "#c4622d" }}>{p.stock}</td>
                                            <td style={{ padding: "14px 20px" }}><span className="tag">{p.category}</span></td>
                                            <td style={{ padding: "14px 20px" }}><button onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))} style={{ background: "none", border: "1px solid #c4622d", color: "#c4622d", padding: "6px 14px", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 11 }}>Supprimer</button></td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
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
    const [step, setStep] = useState("cart");
    const [delivery, setDelivery] = useState("standard");
    const deliveryCost = delivery === "express" ? 50 : delivery === "standard" ? 25 : 0;
    const total = cartTotal + deliveryCost;

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 2000 }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} onClick={() => setShowCart(false)} />
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "min(480px,95vw)", background: "white", display: "flex", flexDirection: "column", animation: "slideIn 0.3s ease" }}>
                <div style={{ padding: "24px 28px", background: "#1a1208", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <h2 style={{ color: "white", fontSize: 20, fontWeight: 300 }}>Mon Panier</h2>
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", marginTop: 2 }}>{cart.length} article{cart.length > 1 ? "s" : ""}</div>
                    </div>
                    <button onClick={() => setShowCart(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", fontSize: 24, cursor: "pointer" }}>✕</button>
                </div>
                <div style={{ flex: 1, overflowY: "auto", padding: "20px 28px" }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "60px 20px", color: "#999", fontFamily: "'Montserrat',sans-serif", fontSize: 13 }}>
                            <div style={{ fontSize: 40, marginBottom: 12 }}>🛒</div>Votre panier est vide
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
                <div style={{ padding: "20px 28px", borderTop: "1px solid #e8dcc8", background: "white" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 18, color: "#1a1208" }}>
                        <span>Total</span><span style={{ color: "#c9a84c", fontWeight: 600 }}>{cartTotal} MAD</span>
                    </div>
                    <button className="btn-gold" style={{ width: "100%", padding: "15px" }} disabled={cart.length === 0}>Passer la Commande →</button>
                </div>
            </div>
        </div>
    );
}

// ============================================================
// CHATBOT
// ============================================================
function Chatbot({ show, setShow, faq }) {
    const [messages, setMessages] = useState([{ from: "bot", text: "Bonjour ! Je suis l'assistant E-beldi. Comment puis-je vous aider?" }]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const getResponse = (msg) => {
        const lower = msg.toLowerCase();
        if (lower.includes("abonnement") || lower.includes("plan") || lower.includes("tarif")) return "Nous proposons 3 types d'abonnements : pour les Coopératives (100 DH ou 250 DH/an), pour les Particuliers (gratuit ou 79 MAD/mois), et pour les Hôtels & Spas (dès 890 MAD/mois). Cliquez sur 'Abonnements' dans le menu pour voir tous les détails!";
        if (lower.includes("livraison") || lower.includes("délai")) return "La livraison standard prend 3-5 jours ouvrables (25 MAD). L'express est disponible sous 24-48h (50 MAD). Le retrait en coopérative est gratuit!";
        if (lower.includes("paiement")) return "Nous acceptons les cartes Visa/Mastercard, le virement bancaire, et le paiement à la livraison pour le Maroc.";
        if (lower.includes("coopérative")) return "Nous travaillons avec 4 coopératives: Argan Souss, Tapis Haut Atlas, Safran de Taliouine et Poterie Fès.";
        return "Je ne suis pas sûr de comprendre. Demandez-moi des infos sur les abonnements, la livraison, les coopératives ou les produits!";
    };

    const sendMessage = () => {
        if (!input.trim()) return;
        const userMsg = input.trim();
        setMessages(prev => [...prev, { from: "user", text: userMsg }]);
        setInput("");
        setIsTyping(true);
        setTimeout(() => { setIsTyping(false); setMessages(prev => [...prev, { from: "bot", text: getResponse(userMsg) }]); }, 1200);
    };

    return (
        <>
            <button onClick={() => setShow(!show)} style={{ position: "fixed", bottom: 30, right: 30, width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", border: "none", cursor: "pointer", boxShadow: "0 8px 25px rgba(201,168,76,0.5)", fontSize: 24, zIndex: 1000, animation: show ? "none" : "pulse 3s infinite" }}>
                {show ? "✕" : "💬"}
            </button>
            {show && (
                <div style={{ position: "fixed", bottom: 105, right: 30, width: "min(380px,90vw)", height: 520, background: "white", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column", zIndex: 999, animation: "fadeIn 0.3s ease", border: "1px solid rgba(201,168,76,0.2)" }}>
                    <div style={{ background: "#1a1208", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
                        <div>
                            <div style={{ color: "white", fontSize: 15, fontWeight: 400 }}>Assistant E-beldi</div>
                            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 1 }}>EN LIGNE</div>
                        </div>
                    </div>
                    <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
                        {messages.map((m, i) => (
                            <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
                                <div style={{ maxWidth: "80%", padding: "10px 14px", background: m.from === "user" ? "linear-gradient(135deg,#c9a84c,#8b6914)" : "#faf7f2", color: m.from === "user" ? "white" : "#333", fontFamily: "'Montserrat',sans-serif", fontSize: 13, lineHeight: 1.5, borderRadius: m.from === "user" ? "12px 12px 0 12px" : "12px 12px 12px 0" }}>{m.text}</div>
                            </div>
                        ))}
                        {isTyping && <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: "#faf7f2", width: "fit-content" }}>{[...Array(3)].map((_,i) => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: "#c9a84c", animation: "pulse 1.4s infinite", animationDelay: `${i*0.2}s` }} />)}</div>}
                        <div ref={messagesEndRef} />
                    </div>
                    <div style={{ padding: "8px 12px", borderTop: "1px solid #f0ebe2", display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {["Abonnements","Livraison","Coopératives","Contact"].map(q => (
                            <button key={q} onClick={() => setInput(q)} style={{ background: "none", border: "1px solid #c9a84c", color: "#c9a84c", padding: "4px 10px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, cursor: "pointer", borderRadius: 12 }}>{q}</button>
                        ))}
                    </div>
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
                    <h2 style={{ fontSize: 28, fontWeight: 300, color: "#1a1208", marginTop: 16 }}>{step === "login" ? "Connexion" : "Créer un Compte"}</h2>
                </div>
                {step === "register" && (
                    <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                        {[["client","🛒 Client"],["cooperative","🏪 Coopérative"]].map(([t,l]) => (
                            <button key={t} onClick={() => setForm({...form, userType: t})} style={{ flex: 1, padding: "12px", border: `2px solid ${form.userType === t ? "#c9a84c" : "#e8dcc8"}`, background: form.userType === t ? "#faf7f2" : "white", fontFamily: "'Montserrat',sans-serif", fontSize: 12, cursor: "pointer", color: form.userType === t ? "#c9a84c" : "#666" }}>{l}</button>
                        ))}
                    </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {step === "register" && <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Votre nom" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none" }} />}
                    <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none" }} />
                    <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Mot de passe" style={{ padding: "14px 18px", border: "1px solid #e8dcc8", fontSize: 14, outline: "none" }} />
                    <button onClick={handleSubmit} className="btn-gold" style={{ padding: "15px", fontSize: 13 }}>{step === "login" ? "Se Connecter" : "Créer mon Compte"}</button>
                </div>
                <div style={{ textAlign: "center", marginTop: 20, fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999" }}>
                    {step === "login" ? <><span>Pas encore de compte? </span><span onClick={() => setStep("register")} style={{ color: "#c9a84c", cursor: "pointer" }}>S'inscrire</span></> : <><span>Déjà inscrit? </span><span onClick={() => setStep("login")} style={{ color: "#c9a84c", cursor: "pointer" }}>Se connecter</span></>}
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
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, lineHeight: 1.8, maxWidth: 280 }}>Connecter les coopératives féminines du Maroc au monde entier. Chaque achat soutient directement les artisanes.</p>
                    </div>
                    <div>
                        <h4 style={{ color: "white", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>Navigation</h4>
                        {["Accueil","Explorer","Coffrets","Abonnements","Partenaires","À Propos"].map(l => <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10, cursor: "pointer" }}>{l}</div>)}
                    </div>
                    <div>
                        <h4 style={{ color: "white", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>Coopératives</h4>
                        {cooperativesData.map(c => <div key={c.id} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10, cursor: "pointer" }}>{c.name}</div>)}
                    </div>
                    <div>
                        <h4 style={{ color: "white", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 20 }}>Contact</h4>
                        {["📍 Marrakech, Maroc","📞 +212 528 000 000","✉️ contact@ebeldi.ma","🕐 Lun-Ven 9h-18h"].map(l => <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10 }}>{l}</div>)}
                    </div>
                </div>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 30, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11 }}>© 2025 E-beldi. Tous droits réservés.</span>
                    <div style={{ display: "flex", gap: 20 }}>
                        {["CGV","Confidentialité","Mentions Légales"].map(l => <span key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, cursor: "pointer" }}>{l}</span>)}
                    </div>
                </div>
            </div>
        </footer>
    );
}