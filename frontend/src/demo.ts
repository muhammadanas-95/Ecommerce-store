/// <reference types="vite/client" />
// Demo mode: runs the store without the Laravel API. Enabled only when VITE_DEMO=true.

const DEMO = {
  key: 'tech-mart',
  notice: 'Demo with sample data. Changes stay in this browser tab.\nAdmin panel: /admin',
};

const products = [
  {"id": 1, "name": "Logitech MX Master 3S", "slug": "logitech-mx-master-3s", "price": 12500, "stock": 35, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800", "description": "Logitech MX Master 3S wireless mouse with 8000 DPI sensor, MagSpeed electromagnetic scroll wheel, USB-C quick charging, and ergonomic design. Works on any surface including glass."},
  {"id": 2, "name": "Razer Huntsman V3 Pro", "slug": "razer-huntsman-v3-pro", "price": 24500, "stock": 20, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800", "description": "Razer Huntsman V3 Pro analog optical keyboard with adjustable actuation, per-key RGB Chroma lighting, magnetic wrist rest, and tournament-grade build. The ultimate competitive gaming keyboard."},
  {"id": 3, "name": "Razer DeathAdder V3 Pro", "slug": "razer-deathadder-v3-pro", "price": 15000, "stock": 25, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=800", "description": "Razer DeathAdder V3 Pro ultra-lightweight wireless gaming mouse at just 63g. Features Focus Pro 30K optical sensor, HyperSpeed wireless, and iconic ergonomic shape trusted by esports pros worldwide."},
  {"id": 4, "name": "Logitech MX Keys S Keyboard", "slug": "logitech-mx-keys-s", "price": 14500, "stock": 22, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1561241142-e4c1a06a39e7?auto=format&fit=crop&q=80&w=800", "description": "Logitech MX Keys S wireless keyboard with smart backlighting, perfect stroke keys, USB-C charging, and multi-device support. Pairs with up to 3 devices with Easy-Switch technology."},
  {"id": 5, "name": "Corsair K100 RGB Mechanical", "slug": "corsair-k100-rgb-mechanical", "price": 28000, "stock": 15, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&q=80&w=800", "description": "Corsair K100 RGB optical-mechanical keyboard with OPX switches, iCUE control wheel, per-key RGB backlighting, PBT double-shot keycaps, and aircraft-grade aluminum frame."},
  {"id": 6, "name": "Sony WH-1000XM5", "slug": "sony-wh-1000xm5", "price": 42000, "stock": 30, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800", "description": "Sony WH-1000XM5 premium noise cancelling headphones with dual-processor technology, 30-hour battery life, crystal-clear hands-free calls, and Hi-Res Audio support. Industry-leading ANC."},
  {"id": 7, "name": "Apple AirPods Pro 2", "slug": "apple-airpods-pro-2", "price": 28000, "stock": 40, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=800", "description": "Apple AirPods Pro 2nd generation with H2 chip, adaptive transparency, personalized spatial audio, MagSafe charging case with speaker and lanyard loop. Up to 2x more active noise cancellation."},
  {"id": 8, "name": "JBL Charge 5 Speaker", "slug": "jbl-charge-5-speaker", "price": 22000, "stock": 22, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800", "description": "JBL Charge 5 portable Bluetooth speaker with IP67 waterproof and dustproof rating, 20 hours playtime, built-in powerbank, and JBL Pro Sound with PartyBoost for pairing multiple speakers."},
  {"id": 9, "name": "Bose QuietComfort Ultra", "slug": "bose-quietcomfort-ultra", "price": 48000, "stock": 18, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800", "description": "Bose QuietComfort Ultra headphones with immersive spatial audio, world-class noise cancellation, CustomTune sound calibration, and luxurious protein leather cushions. Up to 24 hours battery life."},
  {"id": 10, "name": "Marshall Stanmore III", "slug": "marshall-stanmore-iii", "price": 35000, "stock": 12, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800", "description": "Marshall Stanmore III Bluetooth speaker with iconic rock and roll design, powerful room-filling sound, HDMI connectivity, and dynamic loudness for rich audio at any volume level."},
  {"id": 11, "name": "Samsung Galaxy S24 Ultra", "slug": "samsung-galaxy-s24-ultra", "price": 165000, "stock": 15, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800", "description": "Samsung Galaxy S24 Ultra with Snapdragon 8 Gen 3, 6.8-inch Dynamic AMOLED 2X display, 200MP camera system, S Pen built-in, titanium frame, and Galaxy AI features for next-level productivity."},
  {"id": 12, "name": "iPhone 15 Pro Max", "slug": "iphone-15-pro-max", "price": 195000, "stock": 10, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=800", "description": "Apple iPhone 15 Pro Max with A17 Pro chip, 6.7-inch Super Retina XDR display, 48MP main camera with 5x optical zoom, USB-C, titanium design, and Action Button. The most powerful iPhone ever."},
  {"id": 13, "name": "Google Pixel 8 Pro", "slug": "google-pixel-8-pro", "price": 125000, "stock": 14, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800", "description": "Google Pixel 8 Pro with Tensor G3 chip, 6.7-inch Super Actua display, 50MP main camera with AI-powered editing, 7 years of OS updates, and the best Google AI features built right in."},
  {"id": 14, "name": "OnePlus 12 5G", "slug": "oneplus-12-5g", "price": 135000, "stock": 20, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800", "description": "OnePlus 12 5G with Snapdragon 8 Gen 3, 6.82-inch 2K LTPO AMOLED display, Hasselblad 4th-gen camera, 100W SUPERVOOC + 50W wireless charging, and 5400mAh battery. Flagship killer."},
  {"id": 15, "name": "Xiaomi 14 Ultra", "slug": "xiaomi-14-ultra", "price": 145000, "stock": 11, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&q=80&w=800", "description": "Xiaomi 14 Ultra with Leica Summilux quad camera system, Snapdragon 8 Gen 3, 6.73-inch C8 LTPO AMOLED, 16GB RAM, 512GB storage, and professional photography kit support."},
  {"id": 16, "name": "PlayStation DualSense Edge", "slug": "playstation-dualsense-edge", "price": 27500, "stock": 16, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800", "description": "Sony PlayStation DualSense Edge wireless controller with remappable buttons, adjustable triggers, swappable stick caps, and custom profiles. The ultimate PS5 pro gaming controller."},
  {"id": 17, "name": "Elgato Stream Deck MK.2", "slug": "elgato-stream-deck-mk2", "price": 21000, "stock": 19, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&q=80&w=800", "description": "Elgato Stream Deck MK.2 with 15 customizable LCD keys, detachable USB-C cable, adjustable faceplate, and deep integration with OBS, Twitch, YouTube, and more. Essential for streamers and creators."},
  {"id": 18, "name": "SteelSeries Arctis Nova Pro", "slug": "steelseries-arctis-nova-pro", "price": 36000, "stock": 11, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&q=80&w=800", "description": "SteelSeries Arctis Nova Pro wireless gaming headset with active noise cancellation, dual-battery Infinity Power system, multi-source audio mixing, and premium Hi-Fi drivers for audiophile-grade sound."},
  {"id": 19, "name": "Xbox Elite Controller Series 2", "slug": "xbox-elite-controller-series-2", "price": 24000, "stock": 13, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&q=80&w=800", "description": "Xbox Elite Wireless Controller Series 2 with adjustable tension thumbsticks, wrap-around rubberized grip, shorter hair trigger locks, 40 hours battery life, and custom button mapping via Xbox Accessories app."},
  {"id": 20, "name": "Razer Kiyo Pro Webcam", "slug": "razer-kiyo-pro-webcam", "price": 18500, "stock": 17, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&q=80&w=800", "description": "Razer Kiyo Pro USB webcam with adaptive light sensor, HDR-enabled, uncompressed 1080p 60fps, wide-angle lens with adjustable FOV, and STARVIS CMOS sensor for crystal-clear streaming."},
  {"id": 21, "name": "Acer Nitro V Gaming Laptop", "slug": "acer-nitro-v-gaming-laptop", "price": 115000, "stock": 9, "category": "Laptops", "status": "active", "image_url": "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800", "description": "Acer Nitro V with Intel Core i7-13620H, RTX 4050, 15.6-inch FHD 144Hz IPS display, 16GB DDR5 RAM, 512GB SSD. Killer WiFi 6 and 4-zone RGB keyboard for immersive gaming."},
  {"id": 22, "name": "MSI Katana 15 B13V", "slug": "msi-katana-15-b13v", "price": 105000, "stock": 13, "category": "Laptops", "status": "active", "image_url": "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&q=80&w=800", "description": "MSI Katana 15 with 13th Gen Intel Core i7, NVIDIA RTX 4060, 15.6-inch FHD 144Hz, 16GB DDR5, 512GB NVMe SSD. Cooler Boost 5 thermal solution and Hi-Res Audio for gaming and content creation."},
  {"id": 23, "name": "HP Pavilion 15 2024", "slug": "hp-pavilion-15-2024", "price": 85000, "stock": 20, "category": "Laptops", "status": "active", "image_url": "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&q=80&w=800", "description": "HP Pavilion 15 with Intel Core i5-1335U, Intel Iris Xe Graphics, 15.6-inch FHD IPS, 16GB DDR4, 512GB SSD. Lightweight everyday laptop with fast charging and B&O audio."},
  {"id": 24, "name": "Keychron Q1 Pro Mechanical", "slug": "keychron-q1-pro-mechanical", "price": 32000, "stock": 10, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800", "description": "Keychron Q1 Pro wireless custom mechanical keyboard with full aluminum body, hot-swappable Gateron Jupiter switches, QMK/VIA support, south-facing RGB, and 1000Hz polling rate."},
  {"id": 25, "name": "Logitech G Pro X Superlight 2", "slug": "logitech-g-pro-x-superlight-2", "price": 19500, "stock": 18, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?auto=format&fit=crop&q=80&w=800", "description": "Logitech G Pro X Superlight 2 wireless gaming mouse at just 60g with HERO 2 sensor, LIGHTSPEED wireless, 95-hour battery, and zero-additive PTFE feet. The esports standard."},
  {"id": 26, "name": "Apple Magic Keyboard with Touch ID", "slug": "apple-magic-keyboard-touch-id", "price": 22000, "stock": 15, "category": "Mice-Keyboards", "status": "active", "image_url": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800", "description": "Apple Magic Keyboard with Touch ID and numeric keypad for Mac models with Apple silicon. Wireless, rechargeable via Lightning, with a scissor mechanism for comfortable responsive typing."},
  {"id": 27, "name": "Bang & Olufsen Beoplay H95", "slug": "bang-olufsen-beoplay-h95", "price": 95000, "stock": 6, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1583394838223-8a2d3e87b925?auto=format&fit=crop&q=80&w=800", "description": "Bang & Olufsen Beoplay H95 luxury wireless headphones with adaptive ANC, titanium drivers, premium lambskin ear cushions, 38-hour battery, and iconic aluminum touch controls."},
  {"id": 28, "name": "Sonos Era 300 Spatial Speaker", "slug": "sonos-era-300-spatial", "price": 72000, "stock": 9, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800", "description": "Sonos Era 300 with Dolby Atmos spatial audio, six precisely angled drivers, WiFi 6 and Bluetooth, AirPlay 2, line-in support, and Trueplay tuning for room-filling immersive sound."},
  {"id": 29, "name": "Sennheiser Momentum 4 Wireless", "slug": "sennheiser-momentum-4-wireless", "price": 55000, "stock": 14, "category": "Audio", "status": "active", "image_url": "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=800", "description": "Sennheiser Momentum 4 wireless headphones with 60-hour battery life, adaptive noise cancellation, audiophile-grade 42mm drivers, and premium leather-wrapped design for superior comfort."},
  {"id": 30, "name": "Samsung Galaxy Z Fold 5", "slug": "samsung-galaxy-z-fold-5", "price": 185000, "stock": 7, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&q=80&w=800", "description": "Samsung Galaxy Z Fold 5 foldable phone with Snapdragon 8 Gen 2, 7.6-inch Dynamic AMOLED inner display, Flex Mode, IPX8 water resistance, and multitasking like never before."},
  {"id": 31, "name": "iPhone 15 Standard 128GB", "slug": "iphone-15-standard-128gb", "price": 115000, "stock": 25, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800", "description": "Apple iPhone 15 with A16 Bionic chip, 6.1-inch Super Retina XDR OLED, 48MP main camera, Dynamic Island, USB-C, Ceramic Shield front, and all-day battery life."},
  {"id": 32, "name": "Samsung Galaxy A55 5G", "slug": "samsung-galaxy-a55-5g", "price": 68000, "stock": 30, "category": "Smartphones", "status": "active", "image_url": "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&q=80&w=800", "description": "Samsung Galaxy A55 5G with Exynos 1480, 6.6-inch Super AMOLED 120Hz, 50MP OIS triple camera, 5000mAh battery, IP67 water resistance, and Samsung Knox security."},
  {"id": 33, "name": "Razer Blade 15 Gaming Laptop", "slug": "razer-blade-15-gaming", "price": 195000, "stock": 5, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&q=80&w=800", "description": "Razer Blade 15 with Intel Core i9, NVIDIA RTX 4070 Ti, 15.6-inch QHD 240Hz display, 32GB DDR5, 1TB SSD, CNC aluminum unibody, and per-key Chroma RGB. The gaming ultrabook."},
  {"id": 34, "name": "Meta Quest 3 VR Headset", "slug": "meta-quest-3-vr-headset", "price": 85000, "stock": 12, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800", "description": "Meta Quest 3 mixed reality headset with Snapdragon XR2 Gen 2, full-color passthrough, pancake lenses, 4K+ Infinite Display, 128GB storage, and access to hundreds of VR games."},
  {"id": 35, "name": "Nintendo Switch OLED", "slug": "nintendo-switch-oled", "price": 55000, "stock": 22, "category": "Gaming", "status": "active", "image_url": "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&q=80&w=800", "description": "Nintendo Switch OLED Model with vivid 7-inch OLED screen, wide adjustable stand, 64GB internal storage, enhanced audio, and wired LAN port in the dock for stable online gaming."},
];

const seed = () => ({ products: products.map((p) => ({ ...p, created_at: ago(p.id * 1440).slice(0, 10) })) });

const routes: Record<string, Handler> = {
  'GET /test-connection': () => ({ status: 'success', message: 'Demo mode' }),
  'GET /products': () => ({ data: db.products }),
  'GET /products/:id': (_req, id) => ({ data: byId(db.products, id) }),
  'POST /products': ({ body }) => {
    if (db.products.some((p: any) => p.slug === body.slug)) {
      throw new ApiError(422, 'The slug has already been taken.');
    }
    const { image, ...fields } = body;
    const product = {
      ...fields,
      id: nextId(db.products),
      price: Number(body.price),
      stock: Number(body.stock),
      image_url: image || '',
      created_at: ago(0).slice(0, 10),
    };
    db.products.unshift(product);
    return { message: 'Product added to the demo store.', data: product };
  },
  'DELETE /products/:id': (_req, id) => {
    removeById(db.products, id);
    return { message: 'Product deleted.' };
  },
};

// ---------------------------------------------------------------------------
// In-browser API. Requests to /api never leave the page; changes live in
// sessionStorage, so every visitor gets a private copy that resets with the tab.
// ---------------------------------------------------------------------------
type Req = { method: string; path: string; query: URLSearchParams; body: any; token: string };
type Handler = (req: Req, ...ids: number[]) => any;

class ApiError extends Error {
  constructor(public status: number, message: string, public errors?: Record<string, string[]>) {
    super(message);
  }
}

const DB_KEY = `${DEMO.key}-demo-db`;
let db: any;

function loadDb() {
  try {
    const saved = sessionStorage.getItem(DB_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* storage unavailable: use fresh data */ }
  return seed();
}

function saveDb() {
  try { sessionStorage.setItem(DB_KEY, JSON.stringify(db)); } catch { /* keep in memory only */ }
}

const nextId = (rows: any[]) => rows.reduce((max, row) => Math.max(max, row.id), 0) + 1;
const byId = (rows: any[], id: any) => {
  const row = rows.find((r) => r.id === Number(id));
  if (!row) throw new ApiError(404, 'Record not found.');
  return row;
};
const removeById = (rows: any[], id: any) => rows.splice(rows.indexOf(byId(rows, id)), 1);
const ago = (minutes: number) => new Date(Date.now() - minutes * 60000).toISOString();

function paginate(rows: any[], req: Req, perPage = 10) {
  const total = rows.length;
  const last_page = Math.max(1, Math.ceil(total / perPage));
  const current_page = Math.min(last_page, Math.max(1, Number(req.query.get('page')) || 1));
  const start = (current_page - 1) * perPage;
  const data = rows.slice(start, start + perPage);
  return {
    data, current_page, last_page, per_page: perPage, total,
    from: total ? start + 1 : null, to: total ? start + data.length : null,
  };
}

const readFile = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result));
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});

async function parseBody(body: any) {
  if (!body) return {};
  if (typeof body === 'string') {
    try { return JSON.parse(body); } catch { return {}; }
  }
  if (body instanceof FormData) {
    const out: any = {};
    for (const [key, value] of body.entries()) {
      out[key] = value instanceof File ? await readFile(value) : value;
    }
    return out;
  }
  return body;
}

async function handle(method: string, url: string, rawBody: any, auth = '') {
  const { pathname, searchParams } = new URL(url, window.location.origin);
  const path = pathname.replace(/^\/api/, '');
  const body = await parseBody(rawBody);
  const verb = String(body._method || method).toUpperCase();
  delete body._method;
  await new Promise((resolve) => setTimeout(resolve, 150));
  db ??= loadDb();
  try {
    for (const [route, handler] of Object.entries(routes)) {
      const [routeMethod, pattern] = route.split(' ');
      if (routeMethod !== verb) continue;
      const match = path.match(new RegExp(`^${pattern.replace(/:id/g, '(\\d+)')}/?$`));
      if (!match) continue;
      const req: Req = { method: verb, path, query: searchParams, body, token: auth.replace('Bearer ', '') };
      const data = handler(req, ...match.slice(1).map(Number));
      if (verb !== 'GET') saveDb();
      return { status: verb === 'POST' ? 201 : 200, data: JSON.parse(JSON.stringify(data ?? null)) };
    }
    throw new ApiError(404, 'Not available in the demo.');
  } catch (error: any) {
    if (!(error instanceof ApiError)) throw error;
    return { status: error.status, data: { message: error.message, errors: error.errors } };
  }
}

function showNotice() {
  const box = document.createElement('div');
  box.setAttribute('role', 'note');
  box.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;max-width:min(340px,calc(100vw - 24px));'
    + 'padding:10px 36px 10px 12px;border-radius:8px;background:#111827;color:#f9fafb;border:1px solid #374151;'
    + 'font:13px/1.45 system-ui,sans-serif;white-space:pre-line;text-align:left';
  box.textContent = DEMO.notice;
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Close demo note');
  close.style.cssText = 'position:absolute;top:2px;right:4px;width:28px;height:28px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer';
  close.onclick = () => {
    box.remove();
    try { sessionStorage.setItem(`${DB_KEY}-note`, '1'); } catch { /* ignore */ }
  };
  box.append(close);
  try { if (sessionStorage.getItem(`${DB_KEY}-note`)) return; } catch { /* ignore */ }
  document.body.append(box);
}

if (import.meta.env.VITE_DEMO === 'true') {
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input: any, init: any = {}) => {
    const url = typeof input === 'string' ? input : input.url ?? String(input);
    if (!url.startsWith('/api/')) return realFetch(input, init);
    const result = await handle(init.method || 'GET', url, init.body);
    return new Response(JSON.stringify(result.data), {
      status: result.status,
      headers: { 'Content-Type': 'application/json' },
    });
  };
  showNotice();
}
