import { useState, useEffect, useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix icônes Leaflet avec Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const goldIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41],
});

// ─────────────────────────────────────────────
// DONNÉES — Coopératives certifiées Marrakech-Safi
// ─────────────────────────────────────────────
const cooperatives = [
  {
    id: 1, name: "Argan Souss", ville: "Agadir", region: "Marrakech-Safi", lat: 30.4278, lng: -9.5981,
    secteur: "Argan & Cosmétiques", certifiee: true, membres: 45, fondee: 2005,
    rating: 4.8, avis: 124,
    image: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=800&q=85&auto=format&fit=crop",
    cover: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1400&q=85&auto=format&fit=crop",
    tags: ["Argan","Huiles","Cosmétiques","Bio"],
    story: "Fondée en 2005 par 45 femmes rurales du Souss, cette coopérative perpétue l'extraction traditionnelle de l'huile d'argan. Labellisée commerce équitable depuis 2012, elle exporte vers 20 pays tout en préservant un savoir-faire millénaire inscrit au patrimoine immatériel de l'UNESCO.",
    contact: { tel: "+212 528 123 456", email: "argan.souss@ebeldi.ma", adresse: "Route d'Ait Melloul, Agadir 80000" },
    produits: [
      { id: 101, nom: "Huile d'Argan Pure", prix: 120, unite: "100ml", cat: "Huiles", stock: 50, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&q=85&auto=format&fit=crop" },
      { id: 102, nom: "Savon Argan & Rose", prix: 45, unite: "pièce", cat: "Cosmétiques", stock: 80, image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=500&q=85&auto=format&fit=crop" },
      { id: 103, nom: "Crème Visage Argan", prix: 180, unite: "50ml", cat: "Cosmétiques", stock: 30, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=85&auto=format&fit=crop" },
      { id: 104, nom: "Amlou Traditionnel", prix: 85, unite: "250g", cat: "Argan", stock: 45, image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=500&q=85&auto=format&fit=crop" },
    ],
    offresB2B: [
      { label: "Amenities Hôtel (lot 50)", prix: 3200, desc: "Kit savon + crème argan personnalisé à votre logo" },
      { label: "Atelier découverte argan", prix: 800, desc: "Animation 1h pour groupes jusqu'à 20 personnes" },
      { label: "Coffret cadeau VIP", prix: 450, desc: "Sélection premium pour cadeaux clients hôtel" },
    ],
    avisListe: [
      { nom: "Riad Dar Zitoun", type: "Riad", note: 5, texte: "Nos clients adorent les amenities argan. Partenariat renouvelé 3 ans.", date: "Avr 2025" },
      { nom: "Atlas Tours", type: "Tour-opérateur", note: 5, texte: "L'atelier argan est le point fort de nos circuits.", date: "Mars 2025" },
    ]
  },
  {
    id: 2, name: "Tapis Haut Atlas", ville: "Marrakech", region: "Marrakech-Safi", lat: 31.6295, lng: -7.9811,
    secteur: "Tissage & Tapis", certifiee: true, membres: 32, fondee: 2003,
    rating: 4.9, avis: 89,
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=85&auto=format&fit=crop",
    cover: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1400&q=85&auto=format&fit=crop",
    tags: ["Tapis","Tissage","Textile","Berbère"],
    story: "32 artisanes berbères des villages du Haut Atlas tissent à la main des tapis aux motifs ancestraux. Chaque tapis est une carte géographique de l'âme berbère, teint aux plantes locales. Leurs créations ornent les plus beaux riads de Marrakech.",
    contact: { tel: "+212 524 234 567", email: "tapis.atlas@ebeldi.ma", adresse: "Médina de Marrakech, Souk des tapis" },
    produits: [
      { id: 201, nom: "Tapis Berbère 120×80", prix: 850, unite: "pièce", cat: "Tapis", stock: 12, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500&q=85&auto=format&fit=crop" },
      { id: 202, nom: "Coussin Brodé", prix: 220, unite: "pièce", cat: "Textile", stock: 25, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=85&auto=format&fit=crop" },
      { id: 203, nom: "Sac Berbère", prix: 380, unite: "pièce", cat: "Artisanat", stock: 18, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=85&auto=format&fit=crop" },
    ],
    offresB2B: [
      { label: "Décoration chambre (lot 10)", prix: 7500, desc: "Tapis + coussins assortis pour 10 chambres" },
      { label: "Atelier tissage berbère", prix: 1200, desc: "Initiation au tissage pour groupes touristiques" },
      { label: "Tapis sur mesure", prix: 2800, desc: "Création personnalisée aux couleurs de votre établissement" },
    ],
    avisListe: [
      { nom: "La Mamounia", type: "Hôtel 5★", note: 5, texte: "Nos suites sont décorées avec leurs tapis. Qualité irréprochable.", date: "Avr 2025" },
      { nom: "Marrakech Authentique", type: "Agence de voyage", note: 5, texte: "L'atelier tissage est un incontournable de nos circuits.", date: "Mars 2025" },
    ]
  },
  {
    id: 3, name: "Safran de Taliouine", ville: "Taroudant", region: "Marrakech-Safi", lat: 30.5333, lng: -8.8833,
    secteur: "Épices & Produits du terroir", certifiee: true, membres: 28, fondee: 2008,
    rating: 4.7, avis: 67,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=85&auto=format&fit=crop",
    cover: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=85&auto=format&fit=crop",
    tags: ["Safran","Épices","Bio","Terroir"],
    story: "À 1800m d'altitude dans l'Anti-Atlas, 28 femmes cultivent l'or rouge du Maroc depuis 2008. Chaque automne, elles récoltent à la main les stigmates du Crocus sativus — une tradition vieille de 2000 ans. Le safran de Taliouine est le seul au monde à bénéficier d'une IGP marocaine.",
    contact: { tel: "+212 528 345 678", email: "safran.taliouine@ebeldi.ma", adresse: "Taliouine, Province de Taroudant" },
    produits: [
      { id: 301, nom: "Safran Pur Grade 1", prix: 250, unite: "1g", cat: "Safran", stock: 100, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=85&auto=format&fit=crop" },
      { id: 302, nom: "Thé au Safran", prix: 95, unite: "50g", cat: "Épices", stock: 60, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&q=85&auto=format&fit=crop" },
      { id: 303, nom: "Miel & Safran", prix: 145, unite: "200g", cat: "Bio", stock: 35, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&q=85&auto=format&fit=crop" },
    ],
    offresB2B: [
      { label: "Kit bienvenue chambre (×50)", prix: 4500, desc: "Sachet safran + carte histoire pour chaque chambre" },
      { label: "Menu gastronomique safran", prix: 600, desc: "Consultation chef + fourniture safran pour restaurant" },
      { label: "Coffret dégustation", prix: 320, desc: "Assortiment safran, thé et miel pour boutique hôtel" },
    ],
    avisListe: [
      { nom: "Four Seasons Marrakech", type: "Hôtel 5★", note: 5, texte: "Notre chef utilise leur safran. Les clients demandent où l'acheter.", date: "Mars 2025" },
      { nom: "Saveurs du Maroc", type: "Tour gastronomique", note: 4, texte: "Visite de la coopérative intégrée dans notre circuit.", date: "Fév 2025" },
    ]
  },
  {
    id: 4, name: "Poterie de Safi", ville: "Safi", region: "Marrakech-Safi", lat: 32.2994, lng: -9.2372,
    secteur: "Poterie & Céramique", certifiee: true, membres: 38, fondee: 2001,
    rating: 4.6, avis: 112,
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=85&auto=format&fit=crop",
    cover: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1400&q=85&auto=format&fit=crop",
    tags: ["Poterie","Céramique","Zellige","Décoration"],
    story: "Safi est la capitale marocaine de la poterie depuis le XIIe siècle. Cette coopérative mixte de 38 artisans perpétue l'art de la céramique peinte à la main et du zellige. Leurs pièces ornent les plus grands palaces du Maroc et sont exportées dans 15 pays.",
    contact: { tel: "+212 524 456 789", email: "poterie.safi@ebeldi.ma", adresse: "Quartier des potiers, Safi" },
    produits: [
      { id: 401, nom: "Tajine Décoratif", prix: 320, unite: "pièce", cat: "Poterie", stock: 20, image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&q=85&auto=format&fit=crop" },
      { id: 402, nom: "Bol Zellige", prix: 180, unite: "pièce", cat: "Décoration", stock: 40, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&q=85&auto=format&fit=crop" },
      { id: 403, nom: "Vase Peint à la Main", prix: 420, unite: "pièce", cat: "Artisanat", stock: 15, image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=85&auto=format&fit=crop" },
    ],
    offresB2B: [
      { label: "Vaisselle restaurant (×100)", prix: 18000, desc: "Service complet céramique personnalisé pour restaurant" },
      { label: "Décoration lobby hôtel", prix: 12000, desc: "Installation artistique zellige sur mesure" },
      { label: "Atelier poterie touristes", prix: 950, desc: "Initiation 2h pour groupes jusqu'à 15 personnes" },
    ],
    avisListe: [
      { nom: "Riad Kniza", type: "Riad", note: 5, texte: "Toute notre vaisselle vient de Safi. Nos clients adorent.", date: "Avr 2025" },
      { nom: "Maroc Authentique Tours", type: "Tour-opérateur", note: 4, texte: "L'atelier poterie est le moment fort de nos circuits.", date: "Mars 2025" },
    ]
  },
  {
    id: 5, name: "Maroquinerie Marrakech", ville: "Marrakech", region: "Marrakech-Safi", lat: 31.6340, lng: -7.9956,
    secteur: "Maroquinerie & Cuir", certifiee: true, membres: 22, fondee: 1998,
    rating: 4.8, avis: 95,
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=85&auto=format&fit=crop",
    cover: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1400&q=85&auto=format&fit=crop",
    tags: ["Cuir","Maroquinerie","Mode","Babouches"],
    story: "Au cœur de la médina de Marrakech, 22 maîtres maroquiniers travaillent le cuir tanné végétalement selon des techniques transmises depuis le XIVe siècle. Leurs créations — babouches, sacs, ceintures — sont vendues dans les boutiques de luxe de Paris, Milan et New York.",
    contact: { tel: "+212 524 567 890", email: "maroquinerie.mak@ebeldi.ma", adresse: "Médina de Marrakech, Souk des tanneurs" },
    produits: [
      { id: 501, nom: "Babouches Brodées", prix: 280, unite: "paire", cat: "Mode", stock: 30, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=85&auto=format&fit=crop" },
      { id: 502, nom: "Sac Cuir Naturel", prix: 750, unite: "pièce", cat: "Maroquinerie", stock: 12, image: "https://images.unsplash.com/photo-1473188588951-666fce8e7c68?w=500&q=85&auto=format&fit=crop" },
      { id: 503, nom: "Ceinture Artisanale", prix: 180, unite: "pièce", cat: "Cuir", stock: 25, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=500&q=85&auto=format&fit=crop" },
    ],
    offresB2B: [
      { label: "Boutique hôtel (lot démarrage)", prix: 8500, desc: "Sélection 30 pièces pour boutique hôtel ou riad" },
      { label: "Cadeau VIP personnalisé", prix: 650, desc: "Babouches brodées au nom de l'établissement" },
      { label: "Visite tannerie + atelier", prix: 700, desc: "Expérience immersive pour groupes touristiques" },
    ],
    avisListe: [
      { nom: "Sofitel Marrakech", type: "Hôtel 5★", note: 5, texte: "Nos cadeaux de bienvenue VIP viennent de cette coopérative.", date: "Avr 2025" },
      { nom: "Luxury Morocco", type: "Tour-opérateur", note: 5, texte: "La visite tannerie est un must de nos circuits premium.", date: "Mars 2025" },
    ]
  },
  {
    id: 6, name: "Zellige & Bois Essaouira", ville: "Essaouira", region: "Marrakech-Safi", lat: 31.5085, lng: -9.7595,
    secteur: "Bois Thuya & Zellige", certifiee: true, membres: 18, fondee: 1995,
    rating: 4.9, avis: 78,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=85&auto=format&fit=crop",
    cover: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1400&q=85&auto=format&fit=crop",
    tags: ["Thuya","Bois","Zellige","Décoration"],
    story: "Le thuya d'Essaouira est un bois unique au monde, poussant uniquement dans la région de Mogador. Depuis 1995, 18 maîtres artisans sculptent ce bois précieux aux reflets dorés. Leurs œuvres ornent les palaces du monde entier et sont classées patrimoine artisanal national.",
    contact: { tel: "+212 524 678 901", email: "thuya.essaouira@ebeldi.ma", adresse: "Médina d'Essaouira, Rue des artisans" },
    produits: [
      { id: 601, nom: "Boîte Thuya Sculptée", prix: 380, unite: "pièce", cat: "Bois", stock: 15, image: "https://images.unsplash.com/photo-1611486212557-88be5ff6f941?w=500&q=85&auto=format&fit=crop" },
      { id: 602, nom: "Plateau Zellige", prix: 650, unite: "pièce", cat: "Décoration", stock: 8, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&q=85&auto=format&fit=crop" },
      { id: 603, nom: "Cadre Photo Thuya", prix: 220, unite: "pièce", cat: "Artisanat", stock: 22, image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&q=85&auto=format&fit=crop" },
    ],
    offresB2B: [
      { label: "Décoration chambre premium", prix: 5500, desc: "Boîtes thuya + cadres pour 10 chambres" },
      { label: "Atelier sculpture bois", prix: 1100, desc: "Initiation au thuya pour groupes touristiques" },
      { label: "Pièce décorative sur mesure", prix: 3200, desc: "Création unique pour lobby ou restaurant" },
    ],
    avisListe: [
      { nom: "Hôtel Riad Mogador", type: "Hôtel 4★", note: 5, texte: "Nos chambres sont décorées avec leurs pièces. Magnifique.", date: "Avr 2025" },
      { nom: "Essaouira Découverte", type: "Agence locale", note: 5, texte: "L'atelier thuya est le clou de nos visites.", date: "Mars 2025" },
    ]
  },
];

const partenairesTouristiques = [
  { id: "t1", nom: "La Mamounia", type: "Hôtel 5★", ville: "Marrakech", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=85&auto=format&fit=crop", besoins: ["Amenities","Décoration","Cadeaux VIP"], partenaire: true },
  { id: "t2", nom: "Four Seasons Marrakech", type: "Hôtel 5★", ville: "Marrakech", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=85&auto=format&fit=crop", besoins: ["Spa","Restaurant","Boutique"], partenaire: true },
  { id: "t3", nom: "Atlas Tours", type: "Tour-opérateur", ville: "Marrakech", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=85&auto=format&fit=crop", besoins: ["Ateliers","Circuits","Expériences"], partenaire: true },
  { id: "t4", nom: "Riad Dar Zitoun", type: "Riad", ville: "Marrakech", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=85&auto=format&fit=crop", besoins: ["Décoration","Cadeaux","Vaisselle"], partenaire: true },
  { id: "t5", nom: "Air Arabia", type: "Compagnie Aérienne", ville: "Agadir", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=85&auto=format&fit=crop", besoins: ["Duty-free","Cadeaux"], partenaire: true },
  { id: "t6", nom: "Maroc Authentique Tours", type: "Agence de voyage", ville: "Marrakech", image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&q=85&auto=format&fit=crop", besoins: ["Circuits","Ateliers","Storytelling"], partenaire: true },
];

const secteurs = ["Tous", "Argan & Cosmétiques", "Tissage & Tapis", "Épices & Produits du terroir", "Poterie & Céramique", "Maroquinerie & Cuir", "Bois Thuya & Zellige"];

// ─────────────────────────────────────────────
// STYLES GLOBAUX
// ─────────────────────────────────────────────
const G = `
  *{box-sizing:border-box;margin:0;padding:0}
  :root{--or:#c9a84c;--or-l:#e8d5a3;--or-d:#8b6914;--terra:#c4622d;--creme:#faf7f2;--dark:#1a1208;--vert:#4a6741;--sable:#e8dcc8}
  body{background:var(--creme);font-family:'Cormorant Garamond',Georgia,serif}
  .btn{border:none;cursor:pointer;font-family:'Montserrat',sans-serif;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;transition:all .3s;font-size:12px}
  .btn-or{background:linear-gradient(135deg,var(--or),var(--or-d));color:#fff;padding:12px 28px}
  .btn-or:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(201,168,76,.4)}
  .btn-bord{background:transparent;color:var(--or);border:1.5px solid var(--or);padding:11px 27px}
  .btn-bord:hover{background:var(--or);color:#fff}
  .btn-dark{background:var(--dark);color:var(--or);padding:12px 28px}
  .btn-dark:hover{background:#2d1f0a}
  .card{background:#fff;box-shadow:0 4px 30px rgba(26,18,8,.08);transition:all .3s}
  .card:hover{transform:translateY(-4px);box-shadow:0 15px 40px rgba(26,18,8,.15)}
  .tag{display:inline-block;background:var(--or-l);color:var(--or-d);padding:3px 10px;font-family:'Montserrat',sans-serif;font-size:10px;letter-spacing:1px;font-weight:500}
  .nav-l{cursor:pointer;font-family:'Montserrat',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:var(--dark);transition:color .3s;padding:4px 0;position:relative}
  .nav-l::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--or);transition:width .3s}
  .nav-l:hover::after,.nav-l.active::after{width:100%}
  .nav-l:hover,.nav-l.active{color:var(--or)}
  .titre{font-size:clamp(28px,4vw,48px);font-weight:300;color:var(--dark);letter-spacing:2px}
  .sous-titre{font-family:'Montserrat',sans-serif;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:var(--or);margin-bottom:10px}
  .orn{display:flex;align-items:center;gap:16px;margin:10px 0 28px}
  .orn::before,.orn::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--or-l),transparent)}
  input,textarea,select{font-family:'Montserrat',sans-serif;outline:none}
  @keyframes fi{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
  @keyframes si{from{transform:translateX(100%)}to{transform:translateX(0)}}
  @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
  .fi{animation:fi .6s ease forwards}
  .badge-cert{background:var(--vert);color:#fff;font-family:'Montserrat',sans-serif;font-size:9px;letter-spacing:1px;padding:3px 8px;font-weight:600}
  .notif{position:fixed;top:20px;right:20px;z-index:9999;color:#fff;padding:14px 24px;font-family:'Montserrat',sans-serif;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.2);animation:si .3s ease}
`;

// ─────────────────────────────────────────────
// APP PRINCIPALE
// ─────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("accueil");
  const [coopSelectee, setCoopSelectee] = useState(null);
  const [panier, setPanier] = useState([]);
  const [showPanier, setShowPanier] = useState(false);
  const [authModal, setAuthModal] = useState(null);
  const [userType, setUserType] = useState(null);
  const [connecte, setConnecte] = useState(false);
  const [notif, setNotif] = useState(null);
  const [filtreType, setFiltreType] = useState("Tous");
  const [filtreSecteur, setFiltreSecteur] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  const showNotif = (msg, type = "success") => {
    setNotif({ msg, type });
    setTimeout(() => setNotif(null), 3000);
  };

  const ajouterPanier = (produit, coop) => {
    setPanier(prev => {
      const ex = prev.find(i => i.id === produit.id);
      if (ex) return prev.map(i => i.id === produit.id ? { ...i, qte: i.qte + 1 } : i);
      return [...prev, { ...produit, qte: 1, coopNom: coop.name }];
    });
    showNotif(`${produit.nom} ajouté au panier`);
  };

  const retirerPanier = (id) => setPanier(prev => prev.filter(i => i.id !== id));
  const majQte = (id, qte) => {
    if (qte <= 0) return retirerPanier(id);
    setPanier(prev => prev.map(i => i.id === id ? { ...i, qte } : i));
  };

  const totalPanier = panier.reduce((s, i) => s + i.prix * i.qte, 0);
  const nbPanier = panier.reduce((s, i) => s + i.qte, 0);

  const aller = (p, coop = null) => {
    setPage(p);
    if (coop) setCoopSelectee(coop);
    window.scrollTo(0, 0);
  };

  const coopsFiltrees = cooperatives.filter(c => {
    const mS = filtreSecteur === "Tous" || c.secteur === filtreSecteur;
    const mR = recherche === "" || c.name.toLowerCase().includes(recherche.toLowerCase()) || c.ville.toLowerCase().includes(recherche.toLowerCase());
    return mS && mR;
  });

  return (
    <div style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", background: "#faf7f2", minHeight: "100vh" }}>
      <style>{G}</style>
      {notif && <div className="notif" style={{ background: notif.type === "success" ? "#4a6741" : "#c0392b" }}>{notif.type === "success" ? "✓ " : "✗ "}{notif.msg}</div>}

      <Navbar page={page} aller={aller} nbPanier={nbPanier} setShowPanier={setShowPanier} connecte={connecte} setAuthModal={setAuthModal} userType={userType} />

      {page === "accueil"     && <Accueil aller={aller} />}
      {page === "catalogue"   && <Catalogue coops={coopsFiltrees} secteurs={secteurs} filtreSecteur={filtreSecteur} setFiltreSecteur={setFiltreSecteur} recherche={recherche} setRecherche={setRecherche} aller={aller} />}
      {page === "cooperative" && coopSelectee && <PageCoop coop={coopSelectee} ajouterPanier={ajouterPanier} aller={aller} showNotif={showNotif} />}
      {page === "tourisme"    && <PageTourisme aller={aller} setAuthModal={setAuthModal} />}
      {page === "partenaires" && <PagePartenaires partenaires={partenairesTouristiques} />}
      {page === "abonnements" && <PageAbonnements showNotif={showNotif} setAuthModal={setAuthModal} />}
      {page === "dashboard"   && <Dashboard userType={userType} />}
      {page === "apropos"     && <PageAPropos />}

      {showPanier && <Panier panier={panier} retirerPanier={retirerPanier} majQte={majQte} total={totalPanier} setShowPanier={setShowPanier} showNotif={showNotif} />}
      {authModal  && <ModalAuth type={authModal} setAuthModal={setAuthModal} setConnecte={setConnecte} setUserType={setUserType} aller={aller} showNotif={showNotif} />}
    </div>
  );
}

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────
function Navbar({ page, aller, nbPanier, setShowPanier, connecte, setAuthModal, userType }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: scrolled ? "rgba(250,247,242,.97)" : "transparent", backdropFilter: scrolled ? "blur(10px)" : "none", borderBottom: scrolled ? "1px solid rgba(201,168,76,.2)" : "none", transition: "all .4s", padding: "0 5%" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        {/* LOGO */}
        <div onClick={() => aller("accueil")} style={{ cursor: "pointer" }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#1a1208", letterSpacing: 3 }}>e-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
          <div style={{ fontSize: 8, letterSpacing: 3, color: "#c9a84c", fontFamily: "'Montserrat',sans-serif" }}>MARRAKECH-SAFI · ARTISANAT BELDI</div>
        </div>

        {/* LIENS */}
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[["accueil","Accueil"],["catalogue","Catalogue"],["tourisme","Espace Tourisme"],["partenaires","Partenaires"],["abonnements","Abonnements"],["apropos","À Propos"]].map(([p,l]) => (
            <span key={p} onClick={() => aller(p)} className={`nav-l${page===p?" active":""}`}>{l}</span>
          ))}
        </div>

        {/* ACTIONS */}
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          {connecte && <span onClick={() => aller("dashboard")} className="nav-l">Dashboard</span>}
          {!connecte ? (
            <>
              <button onClick={() => setAuthModal("login")} className="btn btn-bord" style={{ padding: "7px 18px", fontSize: 10 }}>Connexion</button>
              <button onClick={() => setAuthModal("register")} className="btn btn-or" style={{ padding: "7px 18px", fontSize: 10 }}>S'inscrire</button>
            </>
          ) : (
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 14, cursor: "pointer" }}>
              {userType === "cooperative" ? "🏪" : userType === "tourisme" ? "🏨" : "👤"}
            </div>
          )}
          <div onClick={() => setShowPanier(true)} style={{ position: "relative", cursor: "pointer", padding: 6 }}>
            <span style={{ fontSize: 20 }}>🛒</span>
            {nbPanier > 0 && <span style={{ position: "absolute", top: 0, right: 0, background: "#c9a84c", color: "#fff", borderRadius: "50%", width: 17, height: 17, fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat',sans-serif", fontWeight: 700 }}>{nbPanier}</span>}
          </div>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────
// QR CODE MODAL — Storytelling coopérative
// ─────────────────────────────────────────────
function QRModal({ coop, onClose }) {
  const val = `e-Beldi | ${coop.name}\nRégion: ${coop.region}\nSecteur: ${coop.secteur}\nFondée: ${coop.fondee} | ${coop.membres} membres\n\n${coop.story}\n\nContact: ${coop.contact.email}`;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.75)", zIndex: 5000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", padding: "40px", maxWidth: 440, width: "90%", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 12, right: 16, background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#999" }}>✕</button>
        <div className="sous-titre" style={{ textAlign: "center" }}>QR Code — Storytelling</div>
        <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", textAlign: "center", marginBottom: 20 }}>{coop.name}</h3>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20, padding: 16, border: "2px solid #e8d5a3", background: "#faf7f2" }}>
          <QRCodeSVG value={val} size={190} fgColor="#1a1208" bgColor="#faf7f2" level="M" />
        </div>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#666", lineHeight: 1.8, marginBottom: 14 }}>{coop.story}</p>
        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", borderTop: "1px solid #f0ebe2", paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span>📍 {coop.ville}</span>
          <span>🗓 Fondée {coop.fondee}</span>
          <span>👥 {coop.membres} membres</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE ACCUEIL
// ─────────────────────────────────────────────
function Accueil({ aller }) {
  return (
    <div>
      {/* HERO */}
      <div style={{ height: "100vh", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "url('https://images.unsplash.com/photo-1548013146-72479768bada?w=1600&q=85&auto=format&fit=crop') center/cover", filter: "brightness(.5)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(26,18,8,.65) 0%,rgba(201,168,76,.1) 100%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,#c9a84c,#c4622d,#c9a84c)" }} />
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 20px" }}>
          <div className="fi">
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 6, color: "#c9a84c", marginBottom: 20 }}>✦ MARRAKECH-SAFI · ARTISANAT BELDI ✦</div>
            <h1 style={{ fontSize: "clamp(40px,7vw,88px)", fontWeight: 300, color: "#fff", lineHeight: 1.1, marginBottom: 20, letterSpacing: 3 }}>
              L'artisanat beldi<br/><span style={{ fontStyle: "italic", color: "#e8d5a3" }}>au cœur du tourisme</span>
            </h1>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,.8)", maxWidth: 580, margin: "0 auto 40px", lineHeight: 1.9 }}>
              Plateforme d'intermédiation entre les coopératives artisanales certifiées de Marrakech-Safi et les entités touristiques — hôtels, riads, agences, tour-opérateurs.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => aller("catalogue")} className="btn btn-or" style={{ padding: "15px 38px", fontSize: 12 }}>Explorer le Catalogue</button>
              <button onClick={() => aller("tourisme")} className="btn btn-bord" style={{ padding: "14px 37px", fontSize: 12, borderColor: "rgba(201,168,76,.7)", color: "#e8d5a3" }}>Espace Tourisme</button>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, letterSpacing: 3, color: "rgba(255,255,255,.4)" }}>DÉCOUVRIR</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,rgba(201,168,76,.6),transparent)" }} />
        </div>
      </div>

      {/* PROBLÉMATIQUE / SOLUTION */}
      <div style={{ background: "#1a1208", padding: "80px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <div style={{ border: "1px solid rgba(201,168,76,.2)", padding: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 12, height: 12, background: "#c4622d" }} />
              <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 3, color: "#c4622d", textTransform: "uppercase" }}>Problématique</span>
            </div>
            {["Les coopératives artisanales manquent de visibilité auprès des acteurs touristiques.","Les touristes reçoivent des produits standardisés, loin de l'authenticité locale.","Absence d'un lien structuré entre offre artisanale et demande touristique."].map((t,i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <span style={{ color: "#c4622d", fontSize: 16, flexShrink: 0, marginTop: 2 }}>•</span>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,.6)", lineHeight: 1.7 }}>{t}</p>
              </div>
            ))}
          </div>
          <div style={{ border: "1px solid rgba(201,168,76,.3)", padding: "40px", background: "rgba(201,168,76,.04)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <div style={{ width: 12, height: 12, background: "#c9a84c" }} />
              <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, letterSpacing: 3, color: "#c9a84c", textTransform: "uppercase" }}>Solution e-Beldi</span>
            </div>
            {["Catalogue numérique des coopératives certifiées de Marrakech-Safi.","Mise en relation directe avec hôtels, riads et tour-opérateurs.","Branding & storytelling avec QR code pour chaque coopérative partenaire."].map((t,i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <span style={{ color: "#c9a84c", fontSize: 16, flexShrink: 0, marginTop: 2 }}>✓</span>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,.7)", lineHeight: 1.7 }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AXES STRATÉGIQUES */}
      <div style={{ padding: "80px 5%", background: "#faf7f2" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 50 }}>
          <div className="sous-titre">Axes Stratégiques — Phase 1</div>
          <h2 className="titre">Marrakech-Safi</h2>
          <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {[
            { icon: "🧶", label: "Artisanat", desc: "Coopératives de tissage, poterie, maroquinerie, zellige, argan…", color: "#c4622d" },
            { icon: "📖", label: "Storytelling", desc: "Chaque coopérative reçoit une identité narrative et visuelle forte.", color: "#c9a84c" },
            { icon: "🏨", label: "Tourisme", desc: "Intégration dans les offres des hôtels, circuits et expériences locales.", color: "#4a6741" },
            { icon: "📱", label: "Digital", desc: "Application & tableau de bord pour coopératives et partenaires touristiques.", color: "#7a5c3e" },
          ].map(ax => (
            <div key={ax.label} style={{ background: "#fff", padding: "32px 24px", borderTop: `4px solid ${ax.color}`, boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{ax.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 500, color: "#1a1208", marginBottom: 10, fontFamily: "'Montserrat',sans-serif" }}>{ax.label}</h3>
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{ax.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* STATS */}
      <div style={{ background: "linear-gradient(135deg,#1a1208,#2d1f0a)", padding: "60px 5%" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40, textAlign: "center" }}>
          {[["6","Coopératives certifiées"],["100+","Artisans partenaires"],["6","Entités touristiques"],["85%","Revenu direct artisans"]].map(([v,l]) => (
            <div key={l}>
              <div style={{ fontSize: 44, fontWeight: 300, color: "#c9a84c", marginBottom: 8 }}>{v}</div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "rgba(255,255,255,.5)", letterSpacing: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* COOPS EN VEDETTE */}
      <div style={{ padding: "80px 5%", background: "#f5f1eb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <div className="sous-titre">Catalogue</div>
            <h2 className="titre">Coopératives certifiées</h2>
            <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
            {cooperatives.slice(0,3).map(c => <CarteCoopMin key={c.id} coop={c} onClick={() => aller("cooperative", c)} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button onClick={() => aller("catalogue")} className="btn btn-or" style={{ padding: "14px 40px" }}>Voir tout le catalogue</button>
          </div>
        </div>
      </div>

      {/* CARTE INTERACTIVE */}
      <CarteCooperatives aller={aller} />

      {/* CTA TOURISME */}
      <div style={{ background: "#1a1208", padding: "80px 5%", textAlign: "center" }}>
        <div className="sous-titre" style={{ color: "#c9a84c" }}>Entités Touristiques</div>
        <h2 className="titre" style={{ color: "#fff", marginBottom: 16 }}>Vous êtes hôtel, riad, agence ou guide ?</h2>
        <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,.6)", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.9 }}>
          Accédez au catalogue B2B des coopératives certifiées, commandez en gros, intégrez des ateliers artisanaux dans vos offres et offrez à vos clients une expérience beldi authentique.
        </p>
        <button onClick={() => aller("tourisme")} className="btn btn-or" style={{ padding: "15px 44px", fontSize: 13 }}>Accéder à l'Espace Tourisme</button>
      </div>

      <Footer aller={aller} />
    </div>
  );
}

// ─────────────────────────────────────────────
// CARTE INTERACTIVE — Coopératives Marrakech-Safi
// ─────────────────────────────────────────────
function FlyToMarker({ center }) {
  const map = useMap();
  useEffect(() => { map.flyTo(center, 10, { duration: 1.2 }); }, [center]);
  return null;
}

function CarteCooperatives({ aller }) {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ background: "#faf7f2", padding: "80px 0 0" }}>
      <div style={{ textAlign: "center", padding: "0 5% 50px" }}>
        <div className="sous-titre">Localisation</div>
        <h2 className="titre">Coopératives sur la carte</h2>
        <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#777", maxWidth: 560, margin: "0 auto" }}>
          Toutes les coopératives certifiées de la région Marrakech-Safi. Cliquez sur un marqueur pour découvrir la coopérative.
        </p>
      </div>

      <div style={{ display: "flex", gap: 0, height: 580 }}>
        {/* LISTE LATÉRALE */}
        <div style={{ width: 300, flexShrink: 0, overflowY: "auto", background: "#1a1208", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "18px 20px", borderBottom: "1px solid rgba(201,168,76,.15)" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 3, color: "#c9a84c" }}>MARRAKECH-SAFI</div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "rgba(255,255,255,.5)", marginTop: 4 }}>{cooperatives.length} coopératives certifiées</div>
          </div>
          {cooperatives.map(c => (
            <div key={c.id} onClick={() => setSelected(c)} style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,.05)", cursor: "pointer", background: selected?.id === c.id ? "rgba(201,168,76,.12)" : "transparent", borderLeft: selected?.id === c.id ? "3px solid #c9a84c" : "3px solid transparent", transition: "all .2s" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <img src={c.image} alt={c.name} style={{ width: 46, height: 46, objectFit: "cover", flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 400, color: selected?.id === c.id ? "#e8d5a3" : "#fff", marginBottom: 2 }}>{c.name}</div>
                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c" }}>📍 {c.ville}</div>
                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "rgba(255,255,255,.4)", marginTop: 2 }}>{c.secteur}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CARTE LEAFLET */}
        <div style={{ flex: 1, position: "relative" }}>
          <MapContainer
            center={[31.0, -8.5]}
            zoom={7}
            style={{ width: "100%", height: "100%" }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {selected && <FlyToMarker center={[selected.lat, selected.lng]} />}
            {cooperatives.map(c => (
              <Marker
                key={c.id}
                position={[c.lat, c.lng]}
                icon={selected?.id === c.id ? goldIcon : new L.Icon.Default()}
                eventHandlers={{ click: () => setSelected(c) }}
              >
                <Popup maxWidth={280}>
                  <div style={{ fontFamily: "'Montserrat',sans-serif", padding: "4px 0" }}>
                    <img src={c.image} alt={c.name} style={{ width: "100%", height: 120, objectFit: "cover", marginBottom: 10 }} />
                    <div style={{ fontSize: 10, color: "#c9a84c", letterSpacing: 1, marginBottom: 4 }}>{c.secteur}</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#1a1208", marginBottom: 4 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: "#777", marginBottom: 6 }}>📍 {c.ville} · {c.membres} membres · Fondée {c.fondee}</div>
                    <div style={{ display: "flex", gap: 2, marginBottom: 10 }}>
                      {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(c.rating) ? "#c9a84c" : "#ddd", fontSize: 12 }}>★</span>)}
                      <span style={{ fontSize: 10, color: "#999", marginLeft: 4 }}>({c.avis})</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                      {c.tags.slice(0,3).map(t => <span key={t} style={{ background: "#e8d5a3", color: "#8b6914", padding: "2px 8px", fontSize: 9, fontWeight: 600 }}>{t}</span>)}
                    </div>
                    <button
                      onClick={() => aller("cooperative", c)}
                      style={{ width: "100%", background: "linear-gradient(135deg,#c9a84c,#8b6914)", color: "#fff", border: "none", padding: "9px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer" }}
                    >
                      Voir la Coopérative →
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* LÉGENDE */}
          <div style={{ position: "absolute", bottom: 20, right: 20, zIndex: 1000, background: "rgba(26,18,8,.9)", padding: "12px 16px", backdropFilter: "blur(8px)" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, letterSpacing: 2, color: "#c9a84c", marginBottom: 8 }}>RÉGION MARRAKECH-SAFI</div>
            {cooperatives.map(c => (
              <div key={c.id} onClick={() => setSelected(c)} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5, cursor: "pointer" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: selected?.id === c.id ? "#c9a84c" : "rgba(255,255,255,.4)", flexShrink: 0 }} />
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: selected?.id === c.id ? "#e8d5a3" : "rgba(255,255,255,.5)" }}>{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CarteCoopMin({ coop, onClick }) {
  return (
    <div className="card" onClick={onClick} style={{ overflow: "hidden", cursor: "pointer" }}>
      <div style={{ height: 190, overflow: "hidden", position: "relative" }}>
        <img src={coop.image} alt={coop.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {coop.certifiee && <span className="badge-cert" style={{ position: "absolute", top: 10, left: 10 }}>✓ CERTIFIÉE</span>}
      </div>
      <div style={{ padding: "18px 20px" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
          {coop.tags.slice(0,2).map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <h4 style={{ fontSize: 18, fontWeight: 400, color: "#1a1208", marginBottom: 4 }}>{coop.name}</h4>
        <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", marginBottom: 10 }}>📍 {coop.ville} · {coop.membres} membres</div>
        <div style={{ display: "flex", gap: 2 }}>
          {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "#ddd", fontSize: 12 }}>★</span>)}
          <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999", marginLeft: 4 }}>({coop.avis})</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// CATALOGUE
// ─────────────────────────────────────────────
function Catalogue({ coops, secteurs, filtreSecteur, setFiltreSecteur, recherche, setRecherche, aller }) {
  const [qrCoop, setQrCoop] = useState(null);
  return (
    <div style={{ paddingTop: 72, minHeight: "100vh" }}>
      {qrCoop && <QRModal coop={qrCoop} onClose={() => setQrCoop(null)} />}
      <div style={{ background: "#1a1208", padding: "70px 5%", textAlign: "center" }}>
        <div className="sous-titre" style={{ color: "#c9a84c" }}>Marrakech-Safi</div>
        <h1 className="titre" style={{ color: "#fff" }}>Catalogue des Coopératives</h1>
        <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,.6)", maxWidth: 560, margin: "0 auto" }}>
          Toutes les coopératives artisanales certifiées de la région Marrakech-Safi. Cliquez sur ▣ pour scanner l'histoire de chaque coopérative.
        </p>
      </div>

      {/* FILTRES */}
      <div style={{ background: "#f5f1eb", padding: "24px 5%", borderBottom: "1px solid #e8dcc8" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
          <input value={recherche} onChange={e => setRecherche(e.target.value)} placeholder="🔍 Rechercher une coopérative, ville…" style={{ flex: 1, minWidth: 220, padding: "11px 16px", border: "1px solid #e8dcc8", fontSize: 13, background: "#fff" }} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {secteurs.map(s => (
              <button key={s} onClick={() => setFiltreSecteur(s)} className="btn" style={{ padding: "8px 16px", fontSize: 10, border: filtreSecteur === s ? "none" : "1px solid #c9a84c", background: filtreSecteur === s ? "linear-gradient(135deg,#c9a84c,#8b6914)" : "transparent", color: filtreSecteur === s ? "#fff" : "#c9a84c" }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "50px 5%" }}>
        <div style={{ marginBottom: 20, fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999" }}>
          {coops.length} coopérative{coops.length > 1 ? "s" : ""} trouvée{coops.length > 1 ? "s" : ""}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(360px,1fr))", gap: 30 }}>
          {coops.map(coop => (
            <div key={coop.id} className="card" style={{ overflow: "hidden" }}>
              <div style={{ height: 210, overflow: "hidden", position: "relative" }}>
                <img src={coop.image} alt={coop.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {coop.certifiee && <span className="badge-cert" style={{ position: "absolute", top: 10, left: 10 }}>✓ CERTIFIÉE</span>}
                <button onClick={() => setQrCoop(coop)} style={{ position: "absolute", top: 10, right: 10, background: "rgba(26,18,8,.85)", border: "1px solid #c9a84c", color: "#c9a84c", padding: "6px 10px", fontFamily: "'Montserrat',sans-serif", fontSize: 10, cursor: "pointer", letterSpacing: 1 }}>▣ QR</button>
              </div>
              <div style={{ padding: "20px" }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                  {coop.tags.slice(0,3).map(t => <span key={t} className="tag">{t}</span>)}
                </div>
                <h4 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 4 }}>{coop.name}</h4>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", marginBottom: 4, letterSpacing: 1 }}>{coop.secteur}</div>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", marginBottom: 12 }}>📍 {coop.ville} · {coop.membres} membres · Fondée {coop.fondee}</div>
                <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                  {[...Array(5)].map((_,i) => <span key={i} style={{ color: i < Math.floor(coop.rating) ? "#c9a84c" : "#ddd", fontSize: 12 }}>★</span>)}
                  <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999", marginLeft: 4 }}>({coop.avis} avis)</span>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => aller("cooperative", coop)} className="btn btn-or" style={{ flex: 1, padding: "10px" }}>Voir la Coopérative</button>
                  <button onClick={() => setQrCoop(coop)} className="btn btn-dark" style={{ padding: "10px 14px", fontSize: 16 }}>▣</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer aller={aller} />
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE COOPÉRATIVE
// ─────────────────────────────────────────────
function PageCoop({ coop, ajouterPanier, aller, showNotif }) {
  const [onglet, setOnglet] = useState("produits");
  const [catActive, setCatActive] = useState("Tous");
  const [qrOpen, setQrOpen] = useState(false);
  const [form, setForm] = useState({ nom: "", email: "", msg: "" });
  const [envoye, setEnvoye] = useState(false);

  const cats = ["Tous", ...new Set(coop.produits.map(p => p.cat))];
  const prodsFiltres = coop.produits.filter(p => catActive === "Tous" || p.cat === catActive);

  const envoyer = () => { setEnvoye(true); setForm({ nom: "", email: "", msg: "" }); setTimeout(() => setEnvoye(false), 4000); };

  return (
    <div style={{ paddingTop: 72 }}>
      {qrOpen && <QRModal coop={coop} onClose={() => setQrOpen(false)} />}

      {/* COVER */}
      <div style={{ height: 480, position: "relative", overflow: "hidden" }}>
        <img src={coop.cover} alt={coop.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(0,0,0,.15) 0%,rgba(26,18,8,.88) 100%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "36px 5%" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
            <div>
              <button onClick={() => aller("catalogue")} style={{ background: "none", border: "none", color: "rgba(255,255,255,.5)", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 2, marginBottom: 10 }}>← CATALOGUE</button>
              {coop.certifiee && <div style={{ marginBottom: 10 }}><span className="badge-cert">✓ COOPÉRATIVE CERTIFIÉE — MARRAKECH-SAFI</span></div>}
              <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                {coop.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
              <h1 style={{ fontSize: "clamp(26px,4vw,50px)", fontWeight: 300, color: "#fff", letterSpacing: 2 }}>{coop.name}</h1>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#e8d5a3", marginTop: 8, letterSpacing: 2 }}>📍 {coop.ville} · {coop.secteur} · {coop.membres} membres · Fondée {coop.fondee}</div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button onClick={() => setQrOpen(true)} className="btn" style={{ background: "rgba(201,168,76,.15)", border: "1px solid #c9a84c", color: "#e8d5a3", padding: "11px 20px", fontSize: 11, display: "flex", alignItems: "center", gap: 8 }}>▣ QR Code Histoire</button>
              <a href={`https://maps.google.com/?q=${coop.ville},Maroc`} target="_blank" rel="noreferrer" className="btn btn-or" style={{ textDecoration: "none", padding: "11px 20px", fontSize: 11 }}>📍 Google Maps</a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 5%" }}>
        {/* HISTOIRE + VIDÉO */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, padding: "70px 0", alignItems: "start" }}>
          <div>
            <div className="sous-titre">Notre Histoire</div>
            <h2 style={{ fontSize: 34, fontWeight: 300, color: "#1a1208", marginBottom: 20 }}>À Propos</h2>
            <div className="orn"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#555", lineHeight: 1.9, marginBottom: 20 }}>{coop.story}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
              {[["📍","Adresse",coop.contact.adresse],["📞","Téléphone",coop.contact.tel],["✉️","Email",coop.contact.email],["🗓","Fondée en",coop.fondee]].map(([ic,lb,vl]) => (
                <div key={lb} style={{ padding: "14px", background: "#faf7f2", borderLeft: "3px solid #c9a84c" }}>
                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, color: "#c9a84c", letterSpacing: 1, marginBottom: 4 }}>{ic} {lb}</div>
                  <div style={{ fontSize: 13, color: "#1a1208" }}>{vl}</div>
                </div>
              ))}
            </div>
            <button onClick={() => setQrOpen(true)} className="btn btn-dark" style={{ display: "flex", alignItems: "center", gap: 10, padding: "13px 22px", fontSize: 11 }}>▣ Scanner le QR Code — Histoire complète</button>
          </div>
          <div>
            <div className="sous-titre">Offres B2B — Entités Touristiques</div>
            <h2 style={{ fontSize: 34, fontWeight: 300, color: "#1a1208", marginBottom: 20 }}>Nos Offres Partenaires</h2>
            <div className="orn"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {coop.offresB2B.map((o, i) => (
                <div key={i} style={{ background: "#fff", padding: "20px 24px", borderLeft: "4px solid #c9a84c", boxShadow: "0 2px 12px rgba(0,0,0,.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <h4 style={{ fontSize: 15, fontWeight: 500, color: "#1a1208" }}>{o.label}</h4>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, fontWeight: 700, color: "#c9a84c", whiteSpace: "nowrap", marginLeft: 12 }}>{o.prix} MAD</span>
                  </div>
                  <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.6 }}>{o.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ONGLETS */}
        <div style={{ borderBottom: "1px solid rgba(201,168,76,.3)", display: "flex", gap: 0, marginBottom: 44 }}>
          {[["produits","Produits"],["avis","Avis Partenaires"],["contact","Contact & Commande B2B"]].map(([t,l]) => (
            <button key={t} onClick={() => setOnglet(t)} style={{ padding: "14px 28px", border: "none", background: "none", borderBottom: onglet === t ? "2px solid #c9a84c" : "2px solid transparent", color: onglet === t ? "#c9a84c" : "#666", fontFamily: "'Montserrat',sans-serif", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", transition: "all .3s" }}>{l}</button>
          ))}
        </div>

        {onglet === "produits" && (
          <div style={{ paddingBottom: 80 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 36, flexWrap: "wrap" }}>
              {cats.map(c => (
                <button key={c} onClick={() => setCatActive(c)} className="btn" style={{ padding: "7px 18px", fontSize: 10, border: catActive === c ? "none" : "1px solid #c9a84c", background: catActive === c ? "linear-gradient(135deg,#c9a84c,#8b6914)" : "transparent", color: catActive === c ? "#fff" : "#c9a84c" }}>{c}</button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 28 }}>
              {prodsFiltres.map(p => (
                <div key={p.id} className="card" style={{ overflow: "hidden" }}>
                  <div style={{ height: 190, overflow: "hidden" }}>
                    <img src={p.image} alt={p.nom} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "18px" }}>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, color: "#c9a84c", letterSpacing: 1, marginBottom: 5 }}>{p.cat}</div>
                    <h4 style={{ fontSize: 17, fontWeight: 400, color: "#1a1208", marginBottom: 10 }}>{p.nom}</h4>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                      <span style={{ fontSize: 20, fontWeight: 600, color: "#c9a84c" }}>{p.prix} MAD<span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999", fontWeight: 400 }}>/{p.unite}</span></span>
                      <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: p.stock > 10 ? "#4a6741" : "#c4622d" }}>{p.stock > 0 ? `${p.stock} en stock` : "Épuisé"}</span>
                    </div>
                    <button onClick={() => ajouterPanier(p, coop)} className="btn btn-or" style={{ width: "100%", padding: "10px" }} disabled={p.stock === 0}>{p.stock > 0 ? "Ajouter au Panier" : "Épuisé"}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {onglet === "avis" && (
          <div style={{ paddingBottom: 80 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 22 }}>
              {coop.avisListe.map((a, i) => (
                <div key={i} style={{ background: "#fff", padding: "26px", boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
                  <div style={{ display: "flex", gap: 2, marginBottom: 10 }}>
                    {[...Array(5)].map((_,j) => <span key={j} style={{ color: j < a.note ? "#c9a84c" : "#ddd", fontSize: 15 }}>★</span>)}
                  </div>
                  <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#555", lineHeight: 1.7, fontStyle: "italic", marginBottom: 14 }}>"{a.texte}"</p>
                  <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #f0ebe2", paddingTop: 10 }}>
                    <div>
                      <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600, color: "#1a1208" }}>{a.nom}</div>
                      <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c" }}>{a.type}</div>
                    </div>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999" }}>{a.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {onglet === "contact" && (
          <div style={{ paddingBottom: 80, maxWidth: 680 }}>
            <h3 style={{ fontSize: 26, fontWeight: 300, color: "#1a1208", marginBottom: 8 }}>Demande de Partenariat B2B</h3>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#777", marginBottom: 24, lineHeight: 1.7 }}>Hôtel, riad, agence ou tour-opérateur ? Contactez directement cette coopérative pour une commande groupée ou un partenariat.</p>
            {envoye && <div style={{ background: "#4a6741", color: "#fff", padding: "16px 20px", fontFamily: "'Montserrat',sans-serif", fontSize: 13, marginBottom: 20 }}>✓ Votre demande a été envoyée à {coop.name} !</div>}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} placeholder="Nom de votre établissement" style={{ padding: "13px 16px", border: "1px solid #e8dcc8", fontSize: 13 }} />
              <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email professionnel" style={{ padding: "13px 16px", border: "1px solid #e8dcc8", fontSize: 13 }} />
              <textarea value={form.msg} onChange={e => setForm({...form, msg: e.target.value})} placeholder="Décrivez votre besoin (quantités, type de partenariat, ateliers…)" rows={5} style={{ padding: "13px 16px", border: "1px solid #e8dcc8", fontSize: 13, resize: "vertical" }} />
              <button onClick={envoyer} className="btn btn-or" style={{ alignSelf: "flex-start", padding: "13px 32px" }}>Envoyer la Demande</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ESPACE TOURISME — Page dédiée aux entités touristiques
// ─────────────────────────────────────────────
function PageTourisme({ aller, setAuthModal }) {
  const typesTourisme = [
    { icon: "🏨", label: "Hôtels & Palaces", desc: "Amenities, décoration, boutique, cadeaux VIP, ateliers pour clients." },
    { icon: "🏡", label: "Riads & Maisons d'hôtes", desc: "Vaisselle artisanale, décoration authentique, expériences beldi." },
    { icon: "✈️", label: "Agences de voyage", desc: "Intégration d'ateliers artisanaux dans vos circuits touristiques." },
    { icon: "🧭", label: "Guides & Tour-opérateurs", desc: "Visites de coopératives, expériences immersives, storytelling." },
  ];
  return (
    <div style={{ paddingTop: 72, minHeight: "100vh" }}>
      {/* HERO */}
      <div style={{ background: "#1a1208", padding: "80px 5%", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: .04, backgroundImage: "repeating-linear-gradient(45deg,#c9a84c 0,#c9a84c 1px,transparent 0,transparent 50%)", backgroundSize: "20px 20px" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="sous-titre" style={{ color: "#c9a84c" }}>Entités Touristiques</div>
          <h1 className="titre" style={{ color: "#fff", marginBottom: 16 }}>Espace Tourisme B2B</h1>
          <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, color: "rgba(255,255,255,.65)", maxWidth: 620, margin: "0 auto 36px", lineHeight: 1.9 }}>
            e-Beldi connecte votre établissement aux coopératives artisanales certifiées de Marrakech-Safi. Offrez à vos clients une expérience beldi authentique — produits, ateliers, storytelling.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => aller("catalogue")} className="btn btn-or" style={{ padding: "14px 36px" }}>Voir le Catalogue</button>
            <button onClick={() => setAuthModal("register")} className="btn btn-bord" style={{ padding: "13px 35px", borderColor: "rgba(201,168,76,.6)", color: "#e8d5a3" }}>Créer un Compte Tourisme</button>
          </div>
        </div>
      </div>

      {/* TYPES D'ENTITÉS */}
      <div style={{ padding: "80px 5%", background: "#faf7f2" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 50 }}>
          <div className="sous-titre">Qui peut rejoindre e-Beldi ?</div>
          <h2 className="titre">Entités touristiques partenaires</h2>
          <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {typesTourisme.map(t => (
            <div key={t.label} style={{ background: "#fff", padding: "32px 24px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,.06)", borderTop: "4px solid #c9a84c" }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>{t.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1a1208", marginBottom: 10, fontFamily: "'Montserrat',sans-serif" }}>{t.label}</h3>
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* COMMENT ÇA MARCHE */}
      <div style={{ background: "#f5f1eb", padding: "80px 5%" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center", marginBottom: 50 }}>
          <div className="sous-titre">Processus</div>
          <h2 className="titre">Comment ça marche ?</h2>
          <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        </div>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0, position: "relative" }}>
          <div style={{ position: "absolute", top: 28, left: "12.5%", right: "12.5%", height: 2, background: "linear-gradient(90deg,#c9a84c,#c4622d,#c9a84c)", zIndex: 0 }} />
          {[["1","Inscrivez-vous","Créez votre compte entité touristique en 2 minutes."],["2","Explorez","Parcourez le catalogue des coopératives certifiées."],["3","Contactez","Envoyez une demande B2B directement à la coopérative."],["4","Partenariat","Intégrez l'artisanat beldi dans vos offres touristiques."]].map(([n,t,d]) => (
            <div key={n} style={{ textAlign: "center", padding: "0 20px", position: "relative", zIndex: 1 }}>
              <div style={{ width: 56, height: 56, background: "linear-gradient(135deg,#c9a84c,#8b6914)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontFamily: "'Montserrat',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>{n}</div>
              <h4 style={{ fontSize: 15, fontWeight: 600, color: "#1a1208", marginBottom: 8, fontFamily: "'Montserrat',sans-serif" }}>{t}</h4>
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AVANTAGES */}
      <div style={{ background: "#1a1208", padding: "80px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center", marginBottom: 50 }}>
          <div className="sous-titre" style={{ color: "#c9a84c" }}>Pourquoi e-Beldi ?</div>
          <h2 className="titre" style={{ color: "#fff" }}>Vos avantages</h2>
          <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
          {[
            ["🎁","Produits authentiques certifiés","Tous nos produits sont issus de coopératives certifiées par le Ministère de l'Artisanat marocain."],
            ["📖","Storytelling inclus","Chaque coopérative dispose d'une identité narrative et d'un QR code pour enrichir l'expérience client."],
            ["🤝","Relation directe","Contactez directement les coopératives sans intermédiaire. 85% du prix va aux artisans."],
            ["🚚","Livraison B2B","Livraisons groupées programmées selon vos besoins, avec facturation simplifiée."],
            ["🎨","Personnalisation","Emballages à votre logo, produits sur mesure, ateliers adaptés à votre clientèle."],
            ["📊","Tableau de bord","Suivez vos commandes, vos partenariats et l'impact social de vos achats en temps réel."],
          ].map(([ic,t,d]) => (
            <div key={t} style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(201,168,76,.15)", padding: "28px 24px" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{ic}</div>
              <h4 style={{ fontSize: 15, fontWeight: 500, color: "#e8d5a3", marginBottom: 10, fontFamily: "'Montserrat',sans-serif" }}>{t}</h4>
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "rgba(255,255,255,.5)", lineHeight: 1.7 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: "linear-gradient(135deg,#c9a84c,#8b6914)", padding: "70px 5%", textAlign: "center" }}>
        <h2 style={{ fontSize: 34, fontWeight: 300, color: "#fff", marginBottom: 14, letterSpacing: 2 }}>Rejoignez le réseau e-Beldi</h2>
        <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,.85)", maxWidth: 500, margin: "0 auto 30px", lineHeight: 1.8 }}>Connectez votre établissement à l'artisanat beldi authentique de Marrakech-Safi.</p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setAuthModal("register")} style={{ background: "#fff", color: "#8b6914", border: "none", padding: "14px 38px", fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: 2, cursor: "pointer" }}>S'INSCRIRE GRATUITEMENT</button>
          <button onClick={() => aller("catalogue")} className="btn btn-bord" style={{ borderColor: "rgba(255,255,255,.7)", color: "#fff", padding: "13px 37px" }}>VOIR LE CATALOGUE</button>
        </div>
      </div>
      <Footer aller={aller} />
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE PARTENAIRES
// ─────────────────────────────────────────────
function PagePartenaires({ partenaires }) {
  return (
    <div style={{ paddingTop: 72, minHeight: "100vh" }}>
      <div style={{ background: "#1a1208", padding: "70px 5%", textAlign: "center" }}>
        <div className="sous-titre" style={{ color: "#c9a84c" }}>Réseau</div>
        <h1 className="titre" style={{ color: "#fff" }}>Nos Partenaires Touristiques</h1>
        <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
      </div>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "70px 5%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 28 }}>
          {partenaires.map(p => (
            <div key={p.id} className="card" style={{ overflow: "hidden" }}>
              <img src={p.image} alt={p.nom} style={{ width: "100%", height: 170, objectFit: "cover" }} />
              <div style={{ padding: "22px" }}>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 2, marginBottom: 4 }}>{p.type}</div>
                <h4 style={{ fontSize: 18, fontWeight: 400, color: "#1a1208", marginBottom: 4 }}>{p.nom}</h4>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999", marginBottom: 12 }}>📍 {p.ville}</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {p.besoins.map(b => <span key={b} className="tag">{b}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background: "#1a1208", padding: "60px", textAlign: "center", marginTop: 60 }}>
          <h2 style={{ fontSize: 32, fontWeight: 300, color: "#fff", marginBottom: 16 }}>Devenez Partenaire</h2>
          <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "rgba(255,255,255,.6)", maxWidth: 500, margin: "0 auto 28px", lineHeight: 1.8 }}>Rejoignez le réseau e-Beldi et connectez votre établissement à l'artisanat authentique de Marrakech-Safi.</p>
          <button className="btn btn-or" style={{ padding: "13px 36px" }}>Nous Contacter</button>
        </div>
      </div>
      <Footer aller={() => {}} />
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE ABONNEMENTS
// ─────────────────────────────────────────────
const plans = {
  cooperatives: [
    { id: "c1", nom: "Starter", prix: 100, periode: "an", gradient: "linear-gradient(135deg,#e8d5a3,#c9a84c)", badge: null, desc: "Pour les coopératives qui débutent leur présence digitale.", features: ["Page coopérative certifiée","10 produits listés","QR Code storytelling","Carte interactive Marrakech-Safi","Formulaire contact B2B","Support email"] },
    { id: "c2", nom: "Artisan Pro", prix: 250, periode: "an", gradient: "linear-gradient(135deg,#e8a87c,#c4622d)", badge: "Populaire", desc: "La solution complète pour développer vos ventes B2B touristiques.", features: ["Page coopérative certifiée","Produits illimités","QR Code storytelling avancé","Mise en avant catalogue","Offres B2B personnalisées","Badge Certifiée","Statistiques & rapports","Support prioritaire"] },
  ],
  tourisme: [
    { id: "t1", nom: "Découverte", prix: 0, periode: "mois", gradient: "linear-gradient(135deg,#a8c4a2,#4a6741)", badge: "Gratuit", desc: "Explorez le catalogue des coopératives certifiées.", features: ["Accès catalogue complet","Demandes de contact","Commandes ponctuelles","Suivi commandes basique"] },
    { id: "t2", nom: "Partenaire", prix: 500, periode: "mois", gradient: "linear-gradient(135deg,#e8d5a3,#8b6914)", badge: "Recommandé", desc: "Pour les établissements souhaitant un partenariat régulier.", features: ["Accès catalogue complet","Commandes groupées B2B","Prix grossiste (−15%)","Livraison programmée","Personnalisation emballage","Dashboard partenaire","Support dédié"] },
    { id: "t3", nom: "Premium Atlas", prix: 1500, periode: "mois", gradient: "linear-gradient(135deg,#4a3520,#1a1208)", badge: "Exclusif", desc: "Pour les palaces et tour-opérateurs premium.", features: ["Tout Partenaire inclus","Prix grossiste (−30%)","Account manager dédié","Ateliers artisanaux sur mesure","Storytelling co-brandé","Visites coopératives VIP","Reporting impact social"] },
  ],
};

function PageAbonnements({ showNotif, setAuthModal }) {
  const [onglet, setOnglet] = useState("cooperatives");
  const currentPlans = plans[onglet];

  return (
    <div style={{ paddingTop: 72, minHeight: "100vh" }}>
      <div style={{ background: "#1a1208", padding: "70px 5%", textAlign: "center" }}>
        <div className="sous-titre" style={{ color: "#c9a84c" }}>Plans & Tarifs</div>
        <h1 className="titre" style={{ color: "#fff" }}>Abonnements e-Beldi</h1>
        <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
          {[["cooperatives","🏪 Coopératives"],["tourisme","🏨 Entités Touristiques"]].map(([k,l]) => (
            <button key={k} onClick={() => setOnglet(k)} className="btn" style={{ padding: "13px 28px", border: `2px solid ${onglet===k?"#c9a84c":"rgba(201,168,76,.3)"}`, background: onglet===k?"rgba(201,168,76,.15)":"transparent", color: onglet===k?"#e8d5a3":"rgba(255,255,255,.5)", fontSize: 12 }}>{l}</button>
          ))}
        </div>
      </div>

      <div style={{ background: "#faf7f2", padding: "70px 5%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: `repeat(${currentPlans.length},1fr)`, gap: 28 }}>
          {currentPlans.map(plan => (
            <div key={plan.id} style={{ background: "#fff", display: "flex", flexDirection: "column", border: plan.badge === "Populaire" || plan.badge === "Recommandé" ? "2px solid #c9a84c" : "1px solid #e8dcc8", boxShadow: plan.badge === "Populaire" || plan.badge === "Recommandé" ? "0 20px 60px rgba(201,168,76,.2)" : "0 4px 20px rgba(0,0,0,.06)", position: "relative", overflow: "hidden" }}>
              {plan.badge && <div style={{ position: "absolute", top: 0, right: 0, background: plan.badge === "Exclusif" ? "#1a1208" : plan.badge === "Gratuit" ? "#4a6741" : "linear-gradient(135deg,#c9a84c,#8b6914)", color: "#fff", padding: "5px 14px", fontFamily: "'Montserrat',sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: 2 }}>{plan.badge}</div>}
              <div style={{ padding: "32px 28px 24px", background: plan.gradient }}>
                <h3 style={{ fontSize: 22, fontWeight: 400, color: "#1a1208", marginBottom: 4 }}>{plan.nom}</h3>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 4, marginTop: 16 }}>
                  {plan.prix === 0 ? <span style={{ fontSize: 36, fontWeight: 600, color: "#1a1208" }}>Gratuit</span> : <>
                    <span style={{ fontSize: 36, fontWeight: 600, color: "#1a1208" }}>{plan.prix}</span>
                    <div style={{ paddingBottom: 5 }}>
                      <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "rgba(26,18,8,.6)", fontWeight: 600 }}>MAD</div>
                      <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, color: "rgba(26,18,8,.4)" }}>/{plan.periode}</div>
                    </div>
                  </>}
                </div>
              </div>
              <div style={{ padding: "18px 28px", borderBottom: "1px solid #f0ebe2" }}>
                <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.7 }}>{plan.desc}</p>
              </div>
              <div style={{ padding: "20px 28px", flex: 1 }}>
                {plan.features.map((f,i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 9 }}>
                    <span style={{ color: "#4a6741", fontSize: 13, flexShrink: 0 }}>✓</span>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#444", lineHeight: 1.4 }}>{f}</span>
                  </div>
                ))}
              </div>
              <div style={{ padding: "20px 28px" }}>
                <button onClick={() => { showNotif(`Plan "${plan.nom}" sélectionné !`); setTimeout(() => setAuthModal("register"), 1200); }} className="btn btn-or" style={{ width: "100%", padding: "13px" }}>
                  {plan.prix === 0 ? "Commencer Gratuitement" : "Choisir ce Plan"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer aller={() => {}} />
    </div>
  );
}

// ─────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────
function Dashboard({ userType }) {
  const [section, setSection] = useState("overview");
  const [produits, setProduits] = useState([
    { id: 1, nom: "Huile d'Argan Pure", prix: 120, stock: 50, cat: "Huiles" },
    { id: 2, nom: "Savon Argan & Rose", prix: 45, stock: 80, cat: "Cosmétiques" },
  ]);
  const [newP, setNewP] = useState({ nom: "", prix: "", stock: "", cat: "" });

  const ajouterProd = () => {
    if (!newP.nom || !newP.prix) return;
    setProduits(prev => [...prev, { id: Date.now(), ...newP, prix: +newP.prix, stock: +newP.stock }]);
    setNewP({ nom: "", prix: "", stock: "", cat: "" });
  };

  const isCoop = userType === "cooperative";

  return (
    <div style={{ paddingTop: 72, minHeight: "100vh", background: "#f5f1eb" }}>
      <div style={{ background: "#1a1208", padding: "36px 5%" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <h1 style={{ fontSize: 28, fontWeight: 300, color: "#fff", marginBottom: 4 }}>
            {isCoop ? "Dashboard Coopérative" : "Dashboard Partenaire Touristique"}
          </h1>
          <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#c9a84c", letterSpacing: 2 }}>
            {isCoop ? "COOPÉRATIVE ARGAN SOUSS — MARRAKECH-SAFI" : "HÔTEL PARTENAIRE — MARRAKECH"}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "36px 5%", display: "grid", gridTemplateColumns: "220px 1fr", gap: 28 }}>
        {/* SIDEBAR */}
        <div style={{ background: "#fff", padding: "16px 0", height: "fit-content", boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
          {(isCoop
            ? [["overview","📊 Vue d'ensemble"],["produits","📦 Mes Produits"],["commandes","🛒 Commandes B2B"],["storytelling","📖 Mon Storytelling"],["profil","⚙️ Profil"]]
            : [["overview","📊 Vue d'ensemble"],["catalogue","🧶 Catalogue"],["commandes","🛒 Mes Commandes"],["ateliers","🎨 Ateliers"],["profil","⚙️ Profil"]]
          ).map(([s,l]) => (
            <div key={s} onClick={() => setSection(s)} style={{ padding: "13px 22px", cursor: "pointer", background: section===s?"#faf7f2":"#fff", borderLeft: section===s?"3px solid #c9a84c":"3px solid transparent", fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: section===s?"#c9a84c":"#555", letterSpacing: 1, transition: "all .2s" }}>{l}</div>
          ))}
        </div>

        {/* CONTENU */}
        <div>
          {/* STATS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, marginBottom: 28 }}>
            {(isCoop
              ? [["156","Commandes B2B","↑ 12%"],["18 450 MAD","Revenus","↑ 8%"],["6","Partenaires actifs","↑ 2"],["4.8 ★","Note moyenne","↑ 0.2"]]
              : [["12","Coopératives","Marrakech-Safi"],["8","Commandes actives","Ce mois"],["3 200 MAD","Dépenses","Ce mois"],["4","Ateliers réservés","Ce trimestre"]]
            ).map(([v,l,t]) => (
              <div key={l} style={{ background: "#fff", padding: "18px 22px", boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: "#c9a84c", marginBottom: 4 }}>{v}</div>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999", letterSpacing: 1 }}>{l}</div>
                <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#4a6741", marginTop: 5 }}>{t}</div>
              </div>
            ))}
          </div>

          {/* SECTION PRODUITS (coop) */}
          {section === "produits" && isCoop && (
            <div>
              <div style={{ background: "#fff", padding: "24px", marginBottom: 22, boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
                <h3 style={{ fontSize: 18, fontWeight: 400, color: "#1a1208", marginBottom: 18 }}>Ajouter un Produit</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: 10 }}>
                  {[["nom","Nom"],["prix","Prix (MAD)"],["stock","Stock"],["cat","Catégorie"]].map(([f,ph]) => (
                    <input key={f} value={newP[f]} onChange={e => setNewP({...newP,[f]:e.target.value})} placeholder={ph} style={{ padding: "11px 14px", border: "1px solid #e8dcc8", fontSize: 12 }} />
                  ))}
                  <button onClick={ajouterProd} className="btn btn-or" style={{ padding: "11px 20px", whiteSpace: "nowrap" }}>+ Ajouter</button>
                </div>
              </div>
              <div style={{ background: "#fff", boxShadow: "0 4px 20px rgba(0,0,0,.06)", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #c9a84c" }}>
                      {["Produit","Prix","Stock","Catégorie","Actions"].map(h => <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontSize: 10, letterSpacing: 2, color: "#c9a84c", textTransform: "uppercase" }}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {produits.map((p,i) => (
                      <tr key={p.id} style={{ borderBottom: "1px solid #f0ebe2", background: i%2===0?"#fff":"#faf7f2" }}>
                        <td style={{ padding: "13px 18px", fontSize: 14, color: "#1a1208" }}>{p.nom}</td>
                        <td style={{ padding: "13px 18px", fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#c9a84c", fontWeight: 600 }}>{p.prix} MAD</td>
                        <td style={{ padding: "13px 18px", fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: p.stock>10?"#4a6741":"#c4622d" }}>{p.stock}</td>
                        <td style={{ padding: "13px 18px" }}><span className="tag">{p.cat}</span></td>
                        <td style={{ padding: "13px 18px" }}><button onClick={() => setProduits(prev=>prev.filter(x=>x.id!==p.id))} style={{ background: "none", border: "1px solid #c4622d", color: "#c4622d", padding: "5px 12px", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 10 }}>Supprimer</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === "overview" && (
            <div style={{ background: "#fff", padding: "28px", boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
              <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 16 }}>
                {isCoop ? "Activité récente — Demandes B2B" : "Activité récente — Commandes"}
              </h3>
              {[
                { label: isCoop ? "La Mamounia — Demande amenities argan" : "Argan Souss — Commande amenities", date: "Aujourd'hui", statut: "En attente", color: "#c9a84c" },
                { label: isCoop ? "Atlas Tours — Réservation atelier" : "Tapis Haut Atlas — Décoration chambre", date: "Hier", statut: "Confirmé", color: "#4a6741" },
                { label: isCoop ? "Riad Dar Zitoun — Commande coffrets" : "Safran Taliouine — Kit bienvenue", date: "Il y a 3j", statut: "Livré", color: "#4a6741" },
              ].map((a,i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #f0ebe2" }}>
                  <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#333" }}>{a.label}</span>
                  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, color: "#999" }}>{a.date}</span>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#fff", background: a.color, padding: "3px 10px", letterSpacing: 1 }}>{a.statut}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PANIER
// ─────────────────────────────────────────────
function Panier({ panier, retirerPanier, majQte, total, setShowPanier, showNotif }) {
  const [etape, setEtape] = useState("panier");
  const [livraison, setLivraison] = useState("standard");
  const frais = livraison === "express" ? 50 : 25;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.5)" }} onClick={() => setShowPanier(false)} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "min(460px,95vw)", background: "#fff", display: "flex", flexDirection: "column", animation: "si .3s ease" }}>
        <div style={{ padding: "22px 26px", background: "#1a1208", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ color: "#fff", fontSize: 18, fontWeight: 300 }}>Mon Panier</h2>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#c9a84c", letterSpacing: 2 }}>{panier.length} article{panier.length>1?"s":""}</div>
          </div>
          <button onClick={() => setShowPanier(false)} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}>✕</button>
        </div>

        {etape === "panier" && <>
          <div style={{ flex: 1, overflowY: "auto", padding: "18px 24px" }}>
            {panier.length === 0
              ? <div style={{ textAlign: "center", padding: "60px 0", color: "#999", fontFamily: "'Montserrat',sans-serif", fontSize: 13 }}>Votre panier est vide</div>
              : panier.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 14, marginBottom: 18, paddingBottom: 18, borderBottom: "1px solid #f0ebe2" }}>
                  <img src={item.image} alt={item.nom} style={{ width: 66, height: 66, objectFit: "cover", flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, color: "#1a1208", marginBottom: 2 }}>{item.nom}</div>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999", marginBottom: 8 }}>{item.coopNom}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <button onClick={() => majQte(item.id, item.qte-1)} style={{ width: 26, height: 26, border: "1px solid #e8dcc8", background: "none", cursor: "pointer" }}>−</button>
                        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600 }}>{item.qte}</span>
                        <button onClick={() => majQte(item.id, item.qte+1)} style={{ width: 26, height: 26, border: "1px solid #e8dcc8", background: "none", cursor: "pointer" }}>+</button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, fontWeight: 600, color: "#c9a84c" }}>{item.prix*item.qte} MAD</span>
                        <button onClick={() => retirerPanier(item.id)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 15 }}>✕</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
          {panier.length > 0 && (
            <div style={{ padding: "18px 24px", borderTop: "1px solid #f0ebe2" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#666" }}>Sous-total</span>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, fontWeight: 600 }}>{total} MAD</span>
              </div>
              <button onClick={() => setEtape("checkout")} className="btn btn-or" style={{ width: "100%", padding: 13 }}>Passer la Commande</button>
            </div>
          )}
        </>}

        {etape === "checkout" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>
            <button onClick={() => setEtape("panier")} style={{ background: "none", border: "none", color: "#999", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontSize: 11, marginBottom: 18 }}>← Retour</button>
            <h3 style={{ fontSize: 20, fontWeight: 300, color: "#1a1208", marginBottom: 18 }}>Livraison</h3>
            {[["standard","Livraison Standard","3-5 jours","25 MAD"],["express","Livraison Express","24-48h","50 MAD"]].map(([v,l,d,p]) => (
              <div key={v} onClick={() => setLivraison(v)} style={{ padding: 14, border: `2px solid ${livraison===v?"#c9a84c":"#e8dcc8"}`, marginBottom: 10, cursor: "pointer", background: livraison===v?"#faf7f2":"#fff" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600, color: "#1a1208" }}>{l}</div>
                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, color: "#999" }}>{d}</div>
                  </div>
                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, fontWeight: 600, color: "#c9a84c" }}>{p}</div>
                </div>
              </div>
            ))}
            <div style={{ borderTop: "1px solid #f0ebe2", paddingTop: 14, marginTop: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#666" }}>Sous-total</span>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12 }}>{total} MAD</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#666" }}>Livraison</span>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12 }}>{frais} MAD</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18, paddingTop: 10, borderTop: "1px solid #f0ebe2" }}>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, fontWeight: 700, color: "#1a1208" }}>Total</span>
                <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 14, fontWeight: 700, color: "#c9a84c" }}>{total+frais} MAD</span>
              </div>
              <button onClick={() => { showNotif("Commande confirmée ! Merci."); setEtape("panier"); setShowPanier(false); }} className="btn btn-or" style={{ width: "100%", padding: 13 }}>Confirmer la Commande</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MODAL AUTH
// ─────────────────────────────────────────────
function ModalAuth({ type, setAuthModal, setConnecte, setUserType, aller, showNotif }) {
  const [form, setForm] = useState({ email: "", password: "", nom: "", userType: "tourisme" });
  const [etape, setEtape] = useState(type);

  const submit = () => {
    setConnecte(true);
    setUserType(form.userType);
    setAuthModal(null);
    if (form.userType === "cooperative") aller("dashboard");
    else if (form.userType === "tourisme") aller("dashboard");
    showNotif("Bienvenue sur e-Beldi !");
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.6)" }} onClick={() => setAuthModal(null)} />
      <div style={{ position: "relative", background: "#fff", width: "min(460px,90vw)", padding: "40px", zIndex: 1, animation: "fi .3s ease" }}>
        <button onClick={() => setAuthModal(null)} style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#999" }}>✕</button>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#1a1208", letterSpacing: 3 }}>e-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
          <h2 style={{ fontSize: 26, fontWeight: 300, color: "#1a1208", marginTop: 14 }}>{etape === "login" ? "Connexion" : "Créer un Compte"}</h2>
        </div>
        {etape === "register" && (
          <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
            {[["cooperative","🏪 Coopérative"],["tourisme","🏨 Entité Touristique"]].map(([t,l]) => (
              <button key={t} onClick={() => setForm({...form, userType: t})} style={{ flex: 1, padding: "11px", border: `2px solid ${form.userType===t?"#c9a84c":"#e8dcc8"}`, background: form.userType===t?"#faf7f2":"#fff", fontFamily: "'Montserrat',sans-serif", fontSize: 11, cursor: "pointer", color: form.userType===t?"#c9a84c":"#666" }}>{l}</button>
            ))}
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {etape === "register" && <input value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} placeholder="Nom de votre établissement / coopérative" style={{ padding: "13px 16px", border: "1px solid #e8dcc8", fontSize: 13 }} />}
          <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email professionnel" style={{ padding: "13px 16px", border: "1px solid #e8dcc8", fontSize: 13 }} />
          <input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} placeholder="Mot de passe" style={{ padding: "13px 16px", border: "1px solid #e8dcc8", fontSize: 13 }} />
          <button onClick={submit} className="btn btn-or" style={{ padding: "14px", fontSize: 12 }}>{etape === "login" ? "Se Connecter" : "Créer mon Compte"}</button>
        </div>
        <div style={{ textAlign: "center", marginTop: 18, fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#999" }}>
          {etape === "login"
            ? <><span>Pas encore de compte ? </span><span onClick={() => setEtape("register")} style={{ color: "#c9a84c", cursor: "pointer" }}>S'inscrire</span></>
            : <><span>Déjà inscrit ? </span><span onClick={() => setEtape("login")} style={{ color: "#c9a84c", cursor: "pointer" }}>Se connecter</span></>
          }
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAGE À PROPOS
// ─────────────────────────────────────────────
function PageAPropos() {
  return (
    <div style={{ paddingTop: 72, minHeight: "100vh" }}>
      <div style={{ height: 380, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "url('https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=1600&q=85&auto=format&fit=crop') center/cover", filter: "brightness(.4)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          <div>
            <div className="sous-titre" style={{ color: "#c9a84c" }}>Notre Mission</div>
            <h1 className="titre" style={{ color: "#fff" }}>À Propos de e-Beldi</h1>
            <div className="orn"><span style={{ color: "#c9a84c", fontSize: 18 }}>✦</span></div>
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 5%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", marginBottom: 80 }}>
          <div>
            <div className="sous-titre">Notre Vision</div>
            <h2 style={{ fontSize: 38, fontWeight: 300, color: "#1a1208", marginBottom: 20 }}>Connecter l'artisanat beldi au tourisme</h2>
            <div className="orn"><span style={{ color: "#c9a84c", fontSize: 16 }}>✦</span></div>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#555", lineHeight: 1.9, marginBottom: 16 }}>
              e-Beldi est une plateforme numérique marocaine qui joue le rôle d'intermédiaire intelligent entre les coopératives artisanales de la région Marrakech-Safi et les entités touristiques.
            </p>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 13, color: "#555", lineHeight: 1.9 }}>
              Elle valorise le savoir-faire local authentique — le Beldi — en le connectant directement à l'économie touristique régionale.
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1590736969955-71cc94901144?w=700&q=85&auto=format&fit=crop" alt="" style={{ width: "100%", height: 380, objectFit: "cover" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 28 }}>
          {[["🌿","Authenticité Beldi","Chaque produit est certifié et fabriqué selon les méthodes traditionnelles de Marrakech-Safi."],["💫","Impact Direct","85% du prix de vente revient directement aux artisans des coopératives partenaires."],["🌍","Tourisme Responsable","Nous créons un lien structuré entre l'offre artisanale et la demande touristique régionale."]].map(([ic,t,d]) => (
            <div key={t} style={{ padding: "36px 28px", background: "#fff", textAlign: "center", boxShadow: "0 4px 30px rgba(0,0,0,.06)", borderTop: "3px solid #c9a84c" }}>
              <div style={{ fontSize: 38, marginBottom: 14 }}>{ic}</div>
              <h3 style={{ fontSize: 20, fontWeight: 400, color: "#1a1208", marginBottom: 10 }}>{t}</h3>
              <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, color: "#666", lineHeight: 1.8 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer aller={() => {}} />
    </div>
  );
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────
function Footer({ aller }) {
  return (
    <footer style={{ background: "#1a1208", padding: "70px 5% 36px", color: "rgba(255,255,255,.55)" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 50, marginBottom: 50 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#fff", letterSpacing: 3, marginBottom: 8 }}>e-<span style={{ color: "#c9a84c" }}>Beldi</span></div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 9, letterSpacing: 3, color: "#c9a84c", marginBottom: 14 }}>MARRAKECH-SAFI · ARTISANAT BELDI</div>
            <p style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 12, lineHeight: 1.8, maxWidth: 260 }}>Plateforme d'intermédiation entre les coopératives artisanales certifiées de Marrakech-Safi et les entités touristiques.</p>
          </div>
          <div>
            <h4 style={{ color: "#fff", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 18 }}>Navigation</h4>
            {["Accueil","Catalogue","Espace Tourisme","Partenaires","Abonnements","À Propos"].map(l => <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, marginBottom: 9, cursor: "pointer" }}>{l}</div>)}
          </div>
          <div>
            <h4 style={{ color: "#fff", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 18 }}>Coopératives</h4>
            {cooperatives.map(c => <div key={c.id} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, marginBottom: 9, cursor: "pointer" }}>{c.name}</div>)}
          </div>
          <div>
            <h4 style={{ color: "#fff", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Montserrat',sans-serif", marginBottom: 18 }}>Contact</h4>
            {["📍 Marrakech, Maroc","📞 +212 528 000 000","✉️ contact@ebeldi.ma","🕐 Lun-Ven 9h-18h"].map(l => <div key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 11, marginBottom: 9 }}>{l}</div>)}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(201,168,76,.15)", paddingTop: 26, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10 }}>© 2025 e-Beldi. Tous droits réservés. Marrakech-Safi, Maroc.</span>
          <div style={{ display: "flex", gap: 18 }}>
            {["CGV","Confidentialité","Mentions Légales"].map(l => <span key={l} style={{ fontFamily: "'Montserrat',sans-serif", fontSize: 10, cursor: "pointer" }}>{l}</span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
