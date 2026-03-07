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
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
        coverImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Fondée en 2005, notre coopérative regroupe 45 femmes de la région du Souss qui travaillent l'huile d'argan selon des méthodes traditionnelles transmises de génération en génération.",
        members: 45,
        founded: 2005,
        phone: "+212 528 123 456",
        email: "argan.souss@coop.ma",
        address: "Route d'Ait Melloul, Agadir 80000",
        mapsLink: "https://maps.google.com/?q=30.4278,-9.5981",
        products: [
            { id: 101, name: "Huile d'Argan Pure", price: 520, unit: "100ml", category: "Huiles", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80", stock: 50 },
            { id: 102, name: "Savon Argan & Rose", price: 180, unit: "pièce", category: "Cosmétiques", image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=400&q=80", stock: 80 },
            { id: 103, name: "Crème Visage Argan", price: 750, unit: "50ml", category: "Cosmétiques", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80", stock: 30 },
            { id: 104, name: "Amlou Traditionnel", price: 320, unit: "250g", category: "Argan", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&q=80", stock: 45 },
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
        image: "https://images.unsplash.com/photo-1590736969596-b4e4d8c7e23c?w=600&q=80",
        coverImage: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&q=80",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Nos 32 artisanes tissent des tapis berbères authentiques à la main depuis plus de 20 ans, perpétuant un art millénaire avec des laines naturelles teintées à base de plantes.",
        members: 32,
        founded: 2003,
        phone: "+212 524 234 567",
        email: "tapis.atlas@coop.ma",
        address: "Médina de Marrakech, Souk des tapis",
        mapsLink: "https://maps.google.com/?q=31.6295,-7.9811",
        products: [
            { id: 201, name: "Tapis Berbère 120x80", price: 7800, unit: "pièce", category: "Tapis", image: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=400&q=80", stock: 12 },
            { id: 202, name: "Coussin Brodé", price: 1800, unit: "pièce", category: "Textile", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80", stock: 25 },
            { id: 203, name: "Sac Berbère", price: 3500, unit: "pièce", category: "Artisanat", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80", stock: 18 },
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
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80",
        coverImage: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=1200&q=80",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "Nous cultivons le safran le plus précieux du monde dans les montagnes de Taliouine. 28 femmes récoltent à la main les stigmates dorés chaque automne.",
        members: 28,
        founded: 2008,
        phone: "+212 528 345 678",
        email: "safran.taliouine@coop.ma",
        address: "Taliouine, Province de Taroudant",
        mapsLink: "https://maps.google.com/?q=30.5333,-8.8833",
        products: [
            { id: 301, name: "Safran Pur Grade 1", price: 1200, unit: "1g", category: "Safran", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&q=80", stock: 100 },
            { id: 302, name: "Thé au Safran", price: 420, unit: "50g", category: "Épices", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80", stock: 60 },
            { id: 303, name: "Miel & Safran", price: 780, unit: "200g", category: "Bio", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80", stock: 35 },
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
        image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
        coverImage: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=80",
        video: "https://www.youtube.com/embed/Nqinx6BRhmI",
        description: "L'art de la zellige et de la poterie marocaine perpétué par 38 femmes artisanes de Fès el-Bali. Chaque pièce raconte l'histoire d'un savoir-faire millénaire.",
        members: 38,
        founded: 2001,
        phone: "+212 535 456 789",
        email: "poterie.fes@coop.ma",
        address: "Médina de Fès, Quartier des potiers",
        mapsLink: "https://maps.google.com/?q=34.0181,-5.0078",
        products: [
            { id: 401, name: "Tajine Décoratif", price: 1800, unit: "pièce", category: "Poterie", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", stock: 20 },
            { id: 402, name: "Bol Zellige", price: 950, unit: "pièce", category: "Décoration", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", stock: 40 },
            { id: 403, name: "Vase Peint", price: 2600, unit: "pièce", category: "Artisanat", image: "https://images.unsplash.com/photo-1609761781617-90e7e4e7cf03?w=400&q=80", stock: 15 },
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
        name: "Coffret Bien-être Argan",
        price: 450,
        originalPrice: 580,
        description: "Un coffret luxueux réunissant les meilleurs produits à l'argan de 2 coopératives",
        cooperatives: ["Coopérative Argan Souss"],
        items: ["Huile d'Argan Pure 100ml", "Savon Argan & Rose x2", "Crème Visage Argan 50ml"],
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
        badge: "Best Seller"
    },
    {
        id: "p2",
        name: "Trésor du Maroc",
        price: 980,
        originalPrice: 1250,
        description: "Une sélection premium de produits artisanaux et épices rares du Maroc",
        cooperatives: ["Tapis Haut Atlas", "Safran de Taliouine"],
        items: ["Safran Grade 1 (2g)", "Coussin Brodé", "Thé au Safran", "Miel & Safran"],
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
        badge: "Premium"
    },
    {
        id: "p3",
        name: "Décoration Marocaine",
        price: 720,
        originalPrice: 920,
        description: "Transformez votre intérieur avec l'artisanat marocain authentique",
        cooperatives: ["Poterie Fès", "Tapis Haut Atlas"],
        items: ["Bol Zellige", "Coussin Brodé", "Tajine Décoratif"],
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600&q=80",
        badge: "Nouveauté"
    },
];

const visibilityClients = [
    { name: "Hôtel La Mamounia", type: "Hôtel 5★", logo: "🏨", description: "Fournisseur officiel en produits artisanaux et cosmétiques argan", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
    { name: "Four Seasons Marrakech", type: "Hôtel 5★", logo: "🌟", description: "Produits bien-être dans les suites et spa", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80" },
    { name: "Fairmont Royal Palm", type: "Resort 5★", logo: "🌴", description: "Coffrets cadeaux pour clients VIP et événements", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80" },
    { name: "Riad Kheirredine", type: "Boutique Hôtel 4★", logo: "🏛️", description: "Décoration intérieure et produits de bienvenue", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80" },
    { name: "Galeries Lafayette Maroc", type: "Grande Surface", logo: "🛍️", description: "Espace artisanat dédié aux coopératives", image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&q=80" },
    { name: "Air Arabia", type: "Compagnie Aérienne", logo: "✈️", description: "Boutique duty-free et cadeaux d'entreprise", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80" },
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
            <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet" />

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
                    <div style={{ fontSize: 22, fontWeight: 600, color: "#1a1208", letterSpacing: 3 }}>COOP<span style={{ color: "#c9a84c" }}>ATLAS</span></div>
                    <div style={{ fontSize: 9, letterSpacing: 4, color: "#c9a84c", fontFamily: "'Montserrat',sans-serif", fontWeight: 400 }}>COOPÉRATIVES DU MAROC</div>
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
                <div style={{ position: "absolute", inset: 0, background: "url('https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1800&q=80') center/cover", filter: "brightness(0.55)" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(26,18,8,0.6) 0%, rgba(201,168,76,0.15) 100%)" }} />

                {/* Decorative Moroccan Pattern */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #c9a84c, #c4622d, #c9a84c)" }} />

                <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 20px" }}>
                    <div className="fade-in">
                        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 6, color: "#c9a84c", marginBottom: 24, textTransform: "uppercase" }}>
                            ✦ Artisanat Authentique du Maroc ✦
                        </div>
                        <h1 style={{ fontSize: "clamp(42px,7vw,90px)", fontWeight: 300, color: "white", lineHeight: 1.1, marginBottom: 24, letterSpacing: 3 }}>
                            Le Savoir-Faire<br/>
                            <span style={{ fontStyle: "italic", color: "#e8d5a3" }}>des Femmes du Maroc</span>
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
                        <PackageCard key={pkg.id} pkg={pkg} large onAdd={() => addToCart({ id: pkg.id, name: pkg.name, price: pkg.price, unit: "coffret", image: pkg.image, stock: 10 }, { name: "CoopAtlas" })} />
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
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1800&q=80" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4)" }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
                    <div>
                        <div className="section-subtitle" style={{ color: "#c9a84c" }}>Notre Mission</div>
                        <h1 className="section-title" style={{ color: "white", marginBottom: 20 }}>À Propos de CoopAtlas</h1>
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
                            CoopAtlas est née d'une conviction : les femmes artisanes du Maroc méritent une vitrine digitale à la hauteur de leur talent. Notre plateforme leur offre un accès direct au marché national et international.
                        </p>
                        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "#555", lineHeight: 1.9 }}>
                            En achetant sur CoopAtlas, vous participez directement à l'autonomisation économique de ces femmes extraordinaires qui perpétuent un patrimoine culturel inestimable.
                        </p>
                    </div>
                    <img src="https://images.unsplash.com/photo-1590736969596-b4e4d8c7e23c?w=600&q=80" alt="" style={{ width: "100%", height: 400, objectFit: "cover" }} />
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
                        { name: "Fatima Zahra", role: "Fondatrice & CEO", img: "https://images.unsplash.com/photo-1580489944761-15a19d674a2d?w=300&q=80" },
                        { name: "Aicha Benali", role: "Coordinatrice Coopératives", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80" },
                        { name: "Meriem Tazi", role: "Responsable Marketing", img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80" },
                        { name: "Nadia Chaoui", role: "Directrice Technique", img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&q=80" },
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
        { from: "bot", text: "Bonjour ! Je suis l'assistant CoopAtlas. Je peux vous aider avec vos questions sur nos coopératives, produits, et livraisons. Comment puis-je vous aider?" }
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
        if (lower.includes("contact") || lower.includes("aide")) return "Vous pouvez nous contacter par: Email: contact@coopatlas.ma | Tél: +212 528 000 000 | Ou via le formulaire de chaque coopérative.";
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
                            <div style={{ color: "white", fontSize: 15, fontWeight: 400 }}>Assistant CoopAtlas</div>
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
        showNotif(`Bienvenue sur CoopAtlas!`);
    };

    return (
        <div style={{ position: "fixed", inset: 0, zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} onClick={() => setAuthModal(null)} />
            <div style={{ position: "relative", background: "white", width: "min(460px,90vw)", padding: "40px", zIndex: 1, animation: "fadeIn 0.3s ease" }}>
                <button onClick={() => setAuthModal(null)} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#999" }}>✕</button>

                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <div style={{ fontSize: 22, fontWeight: 600, color: "#1a1208", letterSpacing: 3 }}>COOP<span style={{ color: "#c9a84c" }}>ATLAS</span></div>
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
                        <div style={{ fontSize: 22, fontWeight: 600, color: "white", letterSpacing: 3, marginBottom: 12 }}>COOP<span style={{ color: "#c9a84c" }}>ATLAS</span></div>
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
                        {["📍 Casablanca, Maroc","📞 +212 528 000 000","✉️ contact@coopatlas.ma","🕐 Lun-Ven 9h-18h"].map(l => (
                            <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, marginBottom: 10 }}>{l}</div>
                        ))}
                    </div>
                </div>
                <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", paddingTop: 30, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11 }}>© 2025 CoopAtlas. Tous droits réservés.</span>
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