export const SHOP = 'https://www.paradisgelateria.no/shop';
export const BASE = 'https://www.paradisgelateria.no';

export const links = {
  shop: SHOP,
  shopGelato: `${BASE}/shop/kategori/iskrem-6056?layoutMode=GALLERY`,
  wolt: 'https://wolt.com/en/nor/oslo/brand/paradis-gelateria',
  foodora: 'https://www.foodora.no/restaurant/tmua/paradis-gelateria-tjuvholmen',
  gavekort:
    'https://paradisgelateria.munu.shop/articles/r2623-digitalt-gavekort--o681-gavekort--p23930-gavekort--c84247-gavekort/gavekort-valgfri-sum--526745',
  eventRequest: `${BASE}/shop/request/605`,
  isbarRequest: `${BASE}/shop/request/631`,
  wholesaleRequest: `${BASE}/shop/request/632`,
  map: `${BASE}/`,
  instagram: 'https://www.instagram.com/paradisgelateria',
  facebook: 'https://www.facebook.com/paradisgelateria',
  email: 'marked@paradisgelateria.no',
  terms: `${BASE}/shop/terms`,
};

export const nav = [
  { href: '/', label: 'Hjem', it: 'Benvenuti', img: '/img/hero-cones.webp' },
  { href: '/gelato', label: 'Gelato', it: 'I nostri gusti', img: '/img/pistacchio.webp' },
  { href: '/kaker', label: 'Kaker', it: 'Le torte', img: '/img/cake-iskremkake.webp' },
  { href: '/events', label: 'Til ditt event', it: 'Feste & catering', img: '/img/cart-portrait.webp' },
  { href: '/engros', label: 'Engros', it: 'Per i professionisti', img: '/img/machine.webp' },
  { href: '/om-paradis', label: 'Om Paradis', it: 'La nostra storia', img: '/img/founders.webp' },
  { href: '/#finn-oss', label: 'Finn oss', it: 'Dove siamo', img: '/img/store.webp' },
];

// Colour of each flavour, sampled by eye from its photo
export const flavours = [
  { id: 'pistacchio', name: 'Pistacchio', type: 'Gelato', color: '#b7b98a', ink: '#2a1614' },
  { id: 'passione', name: 'Frutto della Passione', type: 'Sorbetto', color: '#f2b21b', ink: '#2a1614' },
  { id: 'fondente', name: 'Cioccolato Fondente', type: 'Gelato', color: '#5a2c1a', ink: '#f7f2e9' },
  { id: 'nocciola', name: 'Nocciola', type: 'Gelato', color: '#c9a27a', ink: '#2a1614' },
  { id: 'amarena', name: 'Amarena', type: 'Gelato', color: '#6e0f22', ink: '#f7f2e9' },
  { id: 'caramello', name: 'Caramello Salato', type: 'Gelato', color: '#d9a066', ink: '#2a1614' },
  { id: 'snickers', name: 'Snickers Paradis', type: 'Gelato', color: '#7c4a26', ink: '#f7f2e9' },
  { id: 'mango', name: 'Mango', type: 'Sorbetto', color: '#f5a300', ink: '#2a1614' },
  { id: 'sicilia', name: 'Sicilia', type: 'Gelato', color: '#eec04a', ink: '#2a1614' },
  { id: 'kinder', name: 'Kinder Paradis', type: 'Gelato', color: '#3b1e14', ink: '#f7f2e9' },
  { id: 'limone', name: 'Limone', type: 'Sorbetto', color: '#efe8cf', ink: '#2a1614' },
  { id: 'tiramisu', name: 'Tiramisù', type: 'Gelato', color: '#7a4127', ink: '#f7f2e9' },
  { id: 'stracciatella', name: 'Stracciatella', type: 'Gelato', color: '#2e1610', ink: '#f7f2e9' },
  { id: 'cocco', name: 'Cocco', type: 'Gelato', color: '#f3eee2', ink: '#2a1614' },
  { id: 'cioccolato', name: 'Cioccolato', type: 'Sorbetto', color: '#3a1a12', ink: '#f7f2e9' },
  { id: 'vaniglia', name: 'Vaniglia', type: 'Gelato', color: '#f1e2b8', ink: '#2a1614' },
  { id: 'fragola', name: 'Fragola', type: 'Sorbetto', color: '#ef5a2a', ink: '#2a1614' },
];

export const cakes = [
  { id: 'cake-snickers', name: 'Snickers Cake', href: `${BASE}/shop/bestill/snickers-48932` },
  { id: 'cake-pasjonsfrukt', name: 'Pasjonsfrukt Ostekake', href: `${BASE}/shop/bestill/pasjonsfrukt-ostekake-50095` },
  { id: 'cake-sacher', name: 'Sachertorte', href: `${BASE}/shop/bestill/sachertorte-50096` },
  { id: 'cake-cookies', name: 'Cookies & Cream', href: `${BASE}/shop/bestill/cookies-cream-49758` },
  { id: 'cake-tiramisu', name: 'Tiramisù', href: `${BASE}/shop/kategori/tiramisu-6236?layoutMode=GALLERY` },
  { id: 'cake-iskremkake', name: 'Din egen iskremkake', href: `${BASE}/shop/bestill/liten-iskremkake-52578` },
  { id: 'cake-stor', name: 'Stor iskremkake', href: SHOP },
];

export const locations = [
  { area: 'Tjuvholmen', detail: 'Tjuvholmen allé 6', note: 'Den første butikken — siden 2012' },
  { area: 'Bjørvika', detail: 'Munch Brygge, Oslobukta', note: 'Gelato og kaffe ved vannet' },
  { area: 'Mathallen', detail: 'Vulkan, Grünerløkka', note: 'Midt i Oslos matmarked' },
];
