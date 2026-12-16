import { useState, useMemo, useEffect } from "react";

const gamesList = [
  { name: "Mobile Legends", pub: "Moonton", desc: "Diamond • WDP • Starlight", img: "/games/mlbb.jpg", color: "from-sky-400 to-emerald-400", players: "2.4k hari ini" },
  { name: "Free Fire", pub: "Garena", desc: "Diamond • Booyah Pass", img: "/games/ff.jpg", color: "from-orange-400 to-amber-500", players: "1.8k hari ini" },
  { name: "PUBG Mobile", pub: "Tencent Games", desc: "UC • Royale Pass", img: "/games/pubg.jpg", color: "from-yellow-400 to-orange-500", players: "980 hari ini" },
  { name: "Valorant", pub: "Riot Games", desc: "VP • Battle Pass", img: "/games/valo.jpg", color: "from-rose-500 to-red-600", players: "750 hari ini" },
  { name: "Genshin Impact", pub: "HoYoverse", desc: "Genesis • Welkin Moon", img: "/games/genshin.jpg", color: "from-cyan-300 to-sky-500", players: "620 hari ini" },
  { name: "Honkai Star Rail", pub: "HoYoverse", desc: "Oneiric • Supply Pass", img: "/games/honkai.jpg", color: "from-violet-400 to-purple-600", players: "410 hari ini" },
  { name: "Honor of Kings", pub: "Tencent Games", desc: "Token • Weekly Card", img: "/games/hok.jpg", color: "from-amber-300 to-yellow-500", players: "520 hari ini" },
  { name: "Roblox", pub: "Roblox Corp", desc: "Robux • Premium", img: "/games/roblox.jpg", color: "from-zinc-300 to-zinc-500", players: "890 hari ini" },
];

const gameRules = {
  "Mobile Legends": { needZone: true, labelId: "ID Game", labelZone: "Zone ID", phId: "Contoh: 1234567890", phZone: "Contoh: 1234" },
  "Free Fire": { needZone: false, labelId: "ID Free Fire", labelZone: "", phId: "Contoh: 2233445566", phZone: "" },
  "PUBG Mobile": { needZone: false, labelId: "ID PUBG", labelZone: "", phId: "Contoh: 5123456789", phZone: "" },
  "Valorant": { needZone: false, labelId: "Riot ID", labelZone: "", phId: "Contoh: Nama#1234", phZone: "" },
  "Genshin Impact": { needZone: true, labelId: "UID Genshin", labelZone: "Server", phId: "Contoh: 812345678", phZone: "Asia / America" },
  "Honkai Star Rail": { needZone: true, labelId: "UID Honkai", labelZone: "Server", phId: "Contoh: 812345678", phZone: "Asia / America" },
  "Honor of Kings": { needZone: false, labelId: "ID HoK", labelZone: "", phId: "Contoh: 123456789", phZone: "" },
  "Roblox": { needZone: false, labelId: "Username Roblox", labelZone: "", phId: "Contoh: bocil_sultan", phZone: "" },
};

const products = [
  { id: 1, game: "Mobile Legends", cat: "Diamond", item: "11 Diamonds", price: 3500, oldPrice: 5000, img: "/games/diamond%20ml.png", tag: "FIRST", server: ["Indo", "Global"] },
  { id: 2, game: "Mobile Legends", cat: "Diamond", item: "22 Diamonds", price: 6500, oldPrice: 9000, img: "/games/diamond%20ml.png", tag: "FIRST", server: ["Indo", "Global"] },
  { id: 3, game: "Mobile Legends", cat: "Diamond", item: "50 Diamonds", price: 12500, oldPrice: 16000, img: "/games/diamond%20ml.png", tag: "", server: ["Indo", "Global"] },
  { id: 4, game: "Mobile Legends", cat: "Diamond", item: "86 Diamonds", price: 21000, oldPrice: 24000, img: "/games/diamond%20ml.png", tag: "BEST SELLER", server: ["Indo", "Global", "Malaysia"] },
  { id: 5, game: "Mobile Legends", cat: "Diamond", item: "172 Diamonds", price: 42000, oldPrice: 48000, img: "/games/diamond%20ml.png", tag: "HEMAT", server: ["Indo", "Global"] },
  { id: 6, game: "Mobile Legends", cat: "Diamond", item: "257 Diamonds", price: 62000, oldPrice: 70000, img: "/games/diamond%20ml.png", tag: "", server: ["Indo", "Global"] },
  { id: 7, game: "Mobile Legends", cat: "Diamond", item: "344 Diamonds", price: 82000, oldPrice: 95000, img: "/games/diamond%20ml.png", tag: "", server: ["Indo"] },
  { id: 8, game: "Mobile Legends", cat: "Diamond", item: "514 Diamonds", price: 123000, oldPrice: 140000, img: "/games/diamond%20ml.png", tag: "POPULER", server: ["Indo", "Global"] },
  { id: 9, game: "Mobile Legends", cat: "Diamond", item: "706 Diamonds", price: 168000, oldPrice: 190000, img: "/games/diamond%20ml.png", tag: "", server: ["Indo", "Global"] },
  { id: 10, game: "Mobile Legends", cat: "Diamond", item: "1045 Diamonds", price: 248000, oldPrice: 280000, img: "/games/diamond%20ml.png", tag: "SULTAN", server: ["Indo", "Global"] },
  { id: 11, game: "Mobile Legends", cat: "Diamond", item: "2195 Diamonds", price: 498000, oldPrice: 550000, img: "/games/diamond%20ml.png", tag: "", server: ["Indo", "Global"] },
  { id: 12, game: "Mobile Legends", cat: "Diamond", item: "3688 Diamonds", price: 820000, oldPrice: 900000, img: "/games/diamond%20ml.png", tag: "", server: ["Indo"] },
  { id: 13, game: "Mobile Legends", cat: "Diamond", item: "5532 Diamonds", price: 1240000, oldPrice: 1350000, img: "/games/diamond%20ml.png", tag: "WHALE", server: ["Indo", "Global"] },
  { id: 14, game: "Mobile Legends", cat: "Diamond", item: "12000 Diamonds", price: 2980000, oldPrice: 3200000, img: "/games/diamond%20ml.png", tag: "SULTAN MAX", server: ["Indo"] },
  { id: 15, game: "Mobile Legends", cat: "WDP", item: "Weekly Diamond Pass", price: 28000, oldPrice: 35000, img: "/games/wdp.png", tag: "FIRST", server: ["Indo", "Global"] },
  { id: 16, game: "Mobile Legends", cat: "WDP", item: "Weekly Diamond Pass x2", price: 55000, oldPrice: 68000, img: "/games/wdp.png", tag: "HEMAT", server: ["Indo"] },
  { id: 17, game: "Mobile Legends", cat: "WDP", item: "Weekly Diamond Pass x3", price: 81000, oldPrice: 95000, img: "/games/wdp.png", tag: "", server: ["Indo"] },
  { id: 18, game: "Mobile Legends", cat: "Battle Pass", item: "Starlight Member", price: 85000, oldPrice: 110000, img: "/games/mlbb.jpg", tag: "FIRST", server: ["Indo", "Global", "Malaysia"] },
  { id: 19, game: "Mobile Legends", cat: "Battle Pass", item: "Starlight Member Plus", price: 160000, oldPrice: 190000, img: "/games/mlbb.jpg", tag: "", server: ["Indo", "Global"] },
  { id: 20, game: "Free Fire", cat: "Diamond", item: "50 Diamonds", price: 7000, oldPrice: 10000, img: "/games/diamond%20ff.png", tag: "FIRST", server: ["Indo", "Global"] },
  { id: 21, game: "Free Fire", cat: "Diamond", item: "100 Diamonds", price: 14000, oldPrice: 17000, img: "/games/diamond%20ff.png", tag: "MURAH", server: ["Indo", "Malaysia"] },
  { id: 22, game: "Free Fire", cat: "Diamond", item: "140 Diamonds", price: 19500, oldPrice: 23000, img: "/games/diamond%20ff.png", tag: "", server: ["Indo"] },
  { id: 23, game: "Free Fire", cat: "Diamond", item: "310 Diamonds", price: 42000, oldPrice: 50000, img: "/games/diamond%20ff.png", tag: "", server: ["Indo", "Global"] },
  { id: 24, game: "Free Fire", cat: "Diamond", item: "520 Diamonds", price: 68000, oldPrice: 80000, img: "/games/diamond%20ff.png", tag: "HEMAT", server: ["Indo"] },
  { id: 25, game: "Free Fire", cat: "Diamond", item: "720 Diamonds", price: 95000, oldPrice: 110000, img: "/games/diamond%20ff.png", tag: "", server: ["Indo"] },
  { id: 26, game: "Free Fire", cat: "Diamond", item: "1060 Diamonds", price: 138000, oldPrice: 160000, img: "/games/diamond%20ff.png", tag: "POPULER", server: ["Indo", "Global"] },
  { id: 27, game: "Free Fire", cat: "Diamond", item: "2000 Diamonds", price: 260000, oldPrice: 300000, img: "/games/diamond%20ff.png", tag: "SULTAN", server: ["Indo", "Global"] },
  { id: 28, game: "Free Fire", cat: "Battle Pass", item: "Booyah Pass Season", price: 45000, oldPrice: 60000, img: "/games/boyaah%20pass.png", tag: "FIRST", server: ["Indo"] },
  { id: 29, game: "Free Fire", cat: "Battle Pass", item: "Booyah Pass Bundle", price: 85000, oldPrice: 110000, img: "/games/boyaah%20pass.png", tag: "", server: ["Indo"] },
  { id: 30, game: "Free Fire", cat: "Membership", item: "Weekly Membership", price: 29000, oldPrice: 35000, img: "/games/memberffw.png", tag: "", server: ["Indo", "Global"] },
  { id: 31, game: "Free Fire", cat: "Membership", item: "Monthly Membership", price: 95000, oldPrice: 120000, img: "/games/memberffw.png", tag: "HEMAT", server: ["Indo"] },
  { id: 32, game: "Valorant", cat: "VP", item: "475 VP", price: 50000, oldPrice: 65000, img: "/games/vp%20valo.png", tag: "FIRST", server: ["Indo", "Global", "Singapore"] },
  { id: 33, game: "Valorant", cat: "VP", item: "1000 VP", price: 100000, oldPrice: 120000, img: "/games/vp%20valo.png", tag: "", server: ["Indo", "Global"] },
  { id: 34, game: "Valorant", cat: "VP", item: "2050 VP", price: 200000, oldPrice: 230000, img: "/games/vp%20valo.png", tag: "HEMAT", server: ["Global", "Singapore"] },
  { id: 35, game: "Valorant", cat: "VP", item: "3650 VP", price: 350000, oldPrice: 400000, img: "/games/vp%20valo.png", tag: "SULTAN", server: ["Indo", "Global"] },
  { id: 36, game: "Valorant", cat: "VP", item: "5350 VP", price: 510000, oldPrice: 580000, img: "/games/vp%20valo.png", tag: "", server: ["Global"] },
  { id: 37, game: "Valorant", cat: "VP", item: "11000 VP", price: 1020000, oldPrice: 1150000, img: "/games/vp%20valo.png", tag: "WHALE", server: ["Indo", "Global"] },
  { id: 38, game: "Valorant", cat: "Battle Pass", item: "Battle Pass Act", price: 135000, oldPrice: 160000, img: "/games/vp%20valo.png", tag: "", server: ["Indo", "Global"] },
  { id: 39, game: "PUBG Mobile", cat: "UC", item: "60 UC", price: 14000, oldPrice: 18000, img: "/games/uc.png", tag: "FIRST", server: ["Indo", "Global", "Malaysia"] },
  { id: 40, game: "PUBG Mobile", cat: "UC", item: "120 UC", price: 28000, oldPrice: 34000, img: "/games/uc.png", tag: "", server: ["Indo"] },
  { id: 41, game: "PUBG Mobile", cat: "UC", item: "325 UC", price: 75000, oldPrice: 90000, img: "/games/uc.png", tag: "", server: ["Indo"] },
  { id: 42, game: "PUBG Mobile", cat: "UC", item: "660 UC", price: 148000, oldPrice: 170000, img: "/games/uc.png", tag: "POPULER", server: ["Indo", "Global"] },
  { id: 43, game: "PUBG Mobile", cat: "UC", item: "1800 UC", price: 390000, oldPrice: 440000, img: "/games/uc.png", tag: "HEMAT", server: ["Indo", "Global"] },
  { id: 44, game: "PUBG Mobile", cat: "UC", item: "3850 UC", price: 820000, oldPrice: 920000, img: "/games/uc.png", tag: "SULTAN", server: ["Indo", "Global"] },
  { id: 45, game: "PUBG Mobile", cat: "UC", item: "8100 UC", price: 1650000, oldPrice: 1800000, img: "/games/uc.png", tag: "WHALE", server: ["Indo"] },
  { id: 46, game: "PUBG Mobile", cat: "Battle Pass", item: "Royale Pass A", price: 135000, oldPrice: 160000, img: "/games/royalepass.png", tag: "HOT", server: ["Indo", "Malaysia"] },
  { id: 47, game: "PUBG Mobile", cat: "Battle Pass", item: "Royale Pass Elite", price: 260000, oldPrice: 310000, img: "/games/royalepass.png", tag: "", server: ["Indo"] },
  { id: 48, game: "Genshin Impact", cat: "Genesis", item: "60 Genesis Crystal", price: 15000, oldPrice: 20000, img: "/games/gcgi.png", tag: "FIRST", server: ["Asia", "Global"] },
  { id: 49, game: "Genshin Impact", cat: "Genesis", item: "330 Genesis Crystal", price: 79000, oldPrice: 95000, img: "/games/gcgi.png", tag: "", server: ["Asia"] },
  { id: 50, game: "Genshin Impact", cat: "Genesis", item: "980 Genesis Crystal", price: 235000, oldPrice: 260000, img: "/games/gcgi.png", tag: "", server: ["Asia"] },
  { id: 51, game: "Genshin Impact", cat: "Genesis", item: "1980 Genesis Crystal", price: 470000, oldPrice: 530000, img: "/games/gcgi.png", tag: "HEMAT", server: ["Asia", "Global"] },
  { id: 52, game: "Genshin Impact", cat: "Genesis", item: "3280 Genesis Crystal", price: 780000, oldPrice: 880000, img: "/games/gcgi.png", tag: "SULTAN", server: ["Asia"] },
  { id: 53, game: "Genshin Impact", cat: "Genesis", item: "6480 Genesis Crystal", price: 1550000, oldPrice: 1750000, img: "/games/gcgi.png", tag: "WHALE", server: ["Asia", "Global"] },
  { id: 54, game: "Genshin Impact", cat: "Blessing", item: "Blessing of Welkin Moon", price: 75000, oldPrice: 90000, img: "/games/botw.png", tag: "BEST SELLER", server: ["Asia", "Global"] },
  { id: 55, game: "Honkai Star Rail", cat: "Oneiric", item: "60 Oneiric Shard", price: 15000, oldPrice: 20000, img: "/games/os.png", tag: "FIRST", server: ["Asia", "Global"] },
  { id: 56, game: "Honkai Star Rail", cat: "Oneiric", item: "330 Oneiric Shard", price: 79000, oldPrice: 95000, img: "/games/os.png", tag: "", server: ["Asia"] },
  { id: 57, game: "Honkai Star Rail", cat: "Oneiric", item: "980 Oneiric Shard", price: 235000, oldPrice: 260000, img: "/games/os.png", tag: "", server: ["Asia"] },
  { id: 58, game: "Honkai Star Rail", cat: "Oneiric", item: "1980 Oneiric Shard", price: 470000, oldPrice: 530000, img: "/games/os.png", tag: "HEMAT", server: ["Asia", "Global"] },
  { id: 59, game: "Honkai Star Rail", cat: "Oneiric", item: "6480 Oneiric Shard", price: 1550000, oldPrice: 1750000, img: "/games/os.png", tag: "WHALE", server: ["Asia"] },
  { id: 60, game: "Honkai Star Rail", cat: "Pass", item: "Express Supply Pass", price: 75000, oldPrice: 90000, img: "/games/suplyhonkai.png", tag: "", server: ["Asia"] },
  { id: 61, game: "Honor of Kings", cat: "Token", item: "80 Token", price: 16000, oldPrice: 20000, img: "/games/tokenhok.png", tag: "FIRST", server: ["Indo", "Global"] },
  { id: 62, game: "Honor of Kings", cat: "Token", item: "240 Token", price: 47000, oldPrice: 56000, img: "/games/tokenhok.png", tag: "", server: ["Indo"] },
  { id: 63, game: "Honor of Kings", cat: "Token", item: "400 Token", price: 79000, oldPrice: 95000, img: "/games/tokenhok.png", tag: "", server: ["Indo"] },
  { id: 64, game: "Honor of Kings", cat: "Token", item: "800 Token", price: 155000, oldPrice: 180000, img: "/games/tokenhok.png", tag: "HEMAT", server: ["Indo", "Global"] },
  { id: 65, game: "Honor of Kings", cat: "Token", item: "1600 Token", price: 305000, oldPrice: 350000, img: "/games/tokenhok.png", tag: "SULTAN", server: ["Indo"] },
  { id: 66, game: "Roblox", cat: "Robux", item: "400 Robux", price: 65000, oldPrice: 80000, img: "/games/robbux.png", tag: "FIRST", server: ["Global"] },
  { id: 67, game: "Roblox", cat: "Robux", item: "800 Robux", price: 128000, oldPrice: 150000, img: "/games/robbux.png", tag: "", server: ["Global"] },
  { id: 68, game: "Roblox", cat: "Robux", item: "1700 Robux", price: 265000, oldPrice: 310000, img: "/games/robbux.png", tag: "POPULER", server: ["Global"] },
  { id: 69, game: "Roblox", cat: "Robux", item: "4500 Robux", price: 690000, oldPrice: 780000, img: "/games/robbux.png", tag: "SULTAN", server: ["Global"] },
  { id: 70, game: "Roblox", cat: "Robux", item: "10000 Robux", price: 1480000, oldPrice: 1650000, img: "/games/robbux.png", tag: "WHALE", server: ["Global"] },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedGame, setSelectedGame] = useState(null);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("Semua");
  const [server, setServer] = useState("Indo");
  const [userId, setUserId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [payment, setPayment] = useState("QRIS");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [payStep, setPayStep] = useState("detail");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(null);
  const [cart, setCart] = useState(() => { try { const v = JSON.parse(localStorage.getItem("mm-cart") || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } });
  const [history, setHistory] = useState(() => { try { const v = JSON.parse(localStorage.getItem("mm-history") || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } });
  const [addedId, setAddedId] = useState(null);

  useEffect(() => { try { localStorage.setItem("mm-cart", JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { try { localStorage.setItem("mm-history", JSON.stringify(history)); } catch {} }, [history]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const addToCart = (p) => {
    setCart((prev) => {
      if (prev.some((x) => x.id === p.id)) { showToast("⚠️ Udah di keranjang!"); return prev; }
      return [...prev, p];
    });
    setAddedId(p.id); setTimeout(() => setAddedId(null), 900); showToast(`✓ ${p.item} ditambah`);
  };

  // FIX BUG NAVIGASI: tiap pindah halaman SELAIN topup, selectedGame HARUS di-reset
  const openGame = (name) => { setSelectedGame(name); setSelectedProduct(null); setCatFilter("Semua"); setPage("topup"); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goPage = (id) => {
    setPage(id);
    setMenuOpen(false);
    if (id !== "topup") { setSelectedGame(null); setSelectedProduct(null); setCatFilter("Semua"); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const backToList = () => { setSelectedGame(null); setSelectedProduct(null); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goToIdHelp = () => { setPage("topup"); setSelectedGame("Mobile Legends"); setSelectedProduct(null); setMenuOpen(false); setShowHelp("cek-id"); setTimeout(() => { const el = document.getElementById("input-id-box"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); }, 100); };

  const firstDiamond = useMemo(() => products.filter((p) => p.tag === "FIRST" && ["Diamond", "UC", "VP", "Genesis", "Oneiric", "Token", "Robux"].includes(p.cat)), []);
  const firstPass = useMemo(() => products.filter((p) => p.tag === "FIRST" && ["WDP", "Battle Pass", "Membership", "Blessing", "Pass"].includes(p.cat)), []);
  const gameProducts = useMemo(() => {
    if (!selectedGame) return [];
    return products.filter((p) => p.game === selectedGame && (catFilter === "Semua" || p.cat === catFilter));
  }, [selectedGame, catFilter]);
  const catsForGame = useMemo(() => {
    if (!selectedGame) return ["Semua"];
    return ["Semua", ...new Set(products.filter((p) => p.game === selectedGame).map((p) => p.cat))];
  }, [selectedGame]);

  const total = cart.reduce((s, p) => s + (p?.price || 0), 0);
  const selectedGameInfo = gamesList.find((g) => g.name === selectedGame);
  const flashProducts = gameProducts.filter((p) => p.cat === "WDP");
  const rule = gameRules[selectedGame] || { needZone: false, labelId: "ID Game", labelZone: "Zone ID", phId: "Masukkan ID", phZone: "" };
  const isIdValid = userId.trim() !== "" && (!rule.needZone || zoneId.trim() !== "");

  const handleConfirmCheckout = () => {
    if (!isIdValid) { showToast(rule.needZone ? "⚠️ Isi ID + Zone dulu!" : "⚠️ Isi ID dulu!"); return; }
    if (payStep === "detail") { setPayStep("qris"); return; }
    if (payStep === "qris") { setPayStep("success"); return; }
    if (payStep === "success") {
      const newOrder = { id: "MM-" + Math.floor(Math.random() * 90000 + 10000), game: selectedProduct?.game || "Keranjang", item: selectedProduct ? selectedProduct.item : `${cart.length} item`, price: selectedProduct ? selectedProduct.price : total, userId, zoneId, server, payment, date: new Date().toLocaleString("id-ID"), status: "Sukses" };
      setHistory((prev) => [newOrder, ...prev]);
      setShowCheckout(false); setSelectedProduct(null); setCart([]); setPayStep("detail");
      showToast("✅ Pesanan Sukses! Cek di Riwayat"); goPage("riwayat");
    }
  };

  const menuItems = [
    { id: "dashboard", label: "🏠 Dashboard" },
    { id: "topup", label: "💎 Top Up" },
    { id: "akun", label: "👾 Akun Game" },
    { id: "promo", label: "🎁 Promo" },
    { id: "riwayat", label: "🧾 Riwayat" },
    { id: "cart", label: `🛒 Keranjang (${cart.length})` },
  ];

  const pngLogo = "w-[44px] h-[44px] object-contain shrink-0";
  const discBadge = (p) => {
    const d = Math.round((1 - p.price / p.oldPrice) * 100);
    return d > 0 ? `-${d}%` : "";
  };

  const renderFirstCard = (p) => (
    <div key={p.id} className="relative flex flex-col h-full bg-[#0e1e28] border border-amber-300/25 rounded-[20px] p-3 sm:p-4 overflow-hidden">
      {discBadge(p) && <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full">{discBadge(p)}</span>}
      <div className="flex items-center justify-between gap-2 mt-5">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-zinc-400">{p.game}</p>
          <p className="font-bold text-[13px] sm:text-[15px] leading-snug mt-0.5">{p.item}</p>
        </div>
        <img src={p.img} alt={p.item} className={pngLogo} />
      </div>
      <div className="mt-2"><span className="text-[10px] font-bold bg-amber-300 text-black px-2 py-1 rounded-full">FIRST -50%</span></div>
      <div className="mt-auto pt-3"><p className="font-bold text-[15px] sm:text-[17px] text-amber-300">Rp {p.price.toLocaleString("id-ID")}</p><p className="text-zinc-500 line-through text-[11px]">Rp {p.oldPrice.toLocaleString("id-ID")}</p><button onClick={() => addToCart(p)} className="w-full mt-2.5 py-2.5 rounded-full font-bold text-[12px] sm:text-[13px] bg-amber-300 text-black active:scale-95">{addedId === p.id ? "✓ Ditambahkan" : "Ambil Harga First"}</button></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#060f16] text-white" style={{ fontFamily: "'Plus Jakarta Sans', 'Poppins', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes mmPop { from { opacity: 0; transform: translateY(-8px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .mm-menu { animation: mmPop 0.22s ease-out both; transform-origin: top right; }
        @keyframes mmFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .mm-fade { animation: mmFadeUp 0.25s ease-out both; }
      `}</style>

      <header className="sticky top-0 z-40 bg-[#060f16]/95 backdrop-blur-xl border-b border-cyan-300/15">
        <div className="max-w-[1240px] mx-auto px-4 relative">
          <div className="h-[62px] flex items-center justify-between gap-3">
            <button onClick={() => goPage("dashboard")} className="font-extrabold text-[21px] sm:text-[23px] tracking-tight shrink-0">malam<span className="text-sky-300">.</span><span className="text-sky-400">minggu</span></button>
            <div className="flex items-center gap-2">
              <select value={server} onChange={(e) => setServer(e.target.value)} className="hidden sm:block bg-white/[0.06] border border-white/[0.08] rounded-full px-3 py-2 text-[13px] font-bold outline-none cursor-pointer">
                <option className="bg-black">Indo</option><option className="bg-black">Global</option><option className="bg-black">Malaysia</option><option className="bg-black">Singapore</option><option className="bg-black">Asia</option>
              </select>
              <button onClick={() => goPage("cart")} className="hidden sm:block bg-gradient-to-r from-sky-400 to-emerald-400 text-black px-4 py-2.5 rounded-full font-bold text-[13px]">🛒 ({cart.length})</button>
              <button onClick={() => setMenuOpen(!menuOpen)} className="w-10 h-10 rounded-full bg-white/10 flex flex-col items-center justify-center gap-[5px] active:scale-90 transition duration-200">
                <span className={`block w-5 h-[2px] bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block w-5 h-[2px] bg-white transition-all duration-300 ${menuOpen ? "opacity-0 scale-0" : ""}`} />
                <span className={`block w-5 h-[2px] bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </button>
            </div>
          </div>
          {menuOpen && (
            <div className="mm-menu absolute right-4 top-[60px] w-[240px] bg-[#0e1e28] border border-white/15 rounded-[18px] p-2 shadow-2xl shadow-black/60 z-50">
              {menuItems.map((m, i) => (
                <button key={m.id} onClick={() => goPage(m.id)} style={{ animationDelay: `${i * 30}ms` }} className={`mm-fade w-full text-left px-4 py-3 rounded-xl font-semibold text-[14px] ${page === m.id ? "bg-gradient-to-r from-sky-400 to-emerald-400 text-black" : "text-zinc-200 hover:bg-white/10"}`}>{m.label}</button>
              ))}
              <div className="px-4 py-2 text-[11px] text-zinc-500 border-t border-white/10 mt-1">🟢 Online 24 Jam • Respon &lt; 1 Menit</div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-[1240px] mx-auto px-4 pb-28">
        {page === "dashboard" && (
          <>
            <section className="pt-6 sm:pt-7">
              <p className="text-sky-300 text-[11px] sm:text-[12px] font-bold tracking-[2px]">✦ TOP UP PALING MURAH SE-INDONESIA • 100% AMAN</p>
              <h1 className="font-extrabold text-[27px] sm:text-[34px] md:text-[44px] leading-[1.08] tracking-tight mt-2">Top Up 1 Menit<br />Langsung Masuk,<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-emerald-300">Gak Pake Nunggu!</span></h1>
              <p className="text-zinc-400 text-[13px] sm:text-[14px] mt-2 font-medium">🔥 12.400+ orang udah top up hari ini • Harga termurah, proses kilat, garansi uang kembali kalau gak masuk.</p>
              <div className="flex gap-2 mt-4 flex-wrap">
                <span className="bg-emerald-400/15 text-emerald-300 px-3 py-1.5 rounded-full text-[12px] font-bold">⚡ Proses 1-5 Menit</span>
                <span className="bg-sky-400/15 text-sky-300 px-3 py-1.5 rounded-full text-[12px] font-bold">🛡️ Garansi 100%</span>
                <span className="bg-amber-400/15 text-amber-300 px-3 py-1.5 rounded-full text-[12px] font-bold">⭐ 4.9/5 • 8.2k Ulasan</span>
              </div>
              <div className="relative mt-5">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 text-[16px]">⌕</span>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Cari game..." className="w-full bg-white/[0.06] border border-white/10 rounded-full pl-10 pr-5 py-3 sm:py-3.5 text-[14px] outline-none placeholder:text-zinc-500 focus:border-sky-300/60" />
              </div>
            </section>

            <section className="mt-6 sm:mt-8">
              <div className="flex items-center gap-2">
                <span className="text-[26px] animate-bounce">🔥</span>
                <h2 className="font-extrabold text-[20px] sm:text-[23px]">Paling Laris Hari Ini</h2>
              </div>
              <p className="text-zinc-500 text-[13px] mt-0.5 font-medium">Rebutan ribuan orang tiap jam - stok terbatas, buruan amankan!</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 mt-4">
                {gamesList.filter((g) => g.name.toLowerCase().includes(search.toLowerCase())).map((g) => (
                  <button key={g.name} onClick={() => openGame(g.name)} className="group bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-3 sm:p-3.5 flex items-center gap-3 sm:gap-3.5 text-left hover:border-sky-300/50 hover:-translate-y-0.5 transition active:scale-[0.98]">
                    <div className="w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] shrink-0 rounded-[16px] overflow-hidden flex items-center justify-center">
                      <img src={g.img} alt={g.name} className="w-full h-full object-cover group-hover:scale-110 transition" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-[15px] sm:text-[16px] leading-tight truncate">{g.name}</p>
                      <p className="text-zinc-400 text-[12px]">{g.pub}</p>
                      <p className="text-zinc-500 text-[11px] mt-1 truncate">{g.desc}</p>
                      <p className="text-[11px] mt-2"><span className="bg-sky-300/15 text-sky-300 px-2 py-1 rounded-full font-semibold">Mulai Rp 3.500</span> <span className="text-zinc-500 ml-1">🔥 {g.players}</span></p>
                    </div>
                    <span className="text-zinc-500 shrink-0">→</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-8 sm:mt-10">
              <h2 className="font-extrabold text-[20px] sm:text-[22px]">⚡ First Top Up - Diamond / UC / VP</h2>
              <p className="text-zinc-500 text-[13px] font-medium">Khusus pembelian pertama - diskon sampe 50%, cuma hari ini!</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 mt-4">
                {firstDiamond.slice(0, 8).map(renderFirstCard)}
              </div>
            </section>

            <section className="mt-8 sm:mt-10">
              <h2 className="font-extrabold text-[20px] sm:text-[22px]">🎁 First Top Up - Pass & Membership</h2>
              <p className="text-zinc-500 text-[13px] font-medium">WDP, Starlight, Booyah Pass, Welkin - lebih hemat buat langganan!</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 mt-4">
                {firstPass.slice(0, 8).map(renderFirstCard)}
              </div>
            </section>
          </>
        )}

        {page === "topup" && (
          <div className="pt-5 sm:pt-7">
            {!selectedGame ? (
              <>
                <h1 className="font-extrabold text-[25px] sm:text-[27px]">Pilih Game-nya, Langsung Gas!</h1>
                <p className="text-zinc-400 text-[14px] mt-1 font-medium">Semua game ada, harga paling murah, masuk 1 menit.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 mt-5">
                  {gamesList.map((g) => (
                    <button key={g.name} onClick={() => openGame(g.name)} className="bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-3 sm:p-3.5 flex items-center gap-3.5 text-left hover:border-sky-300/50 active:scale-[0.98]">
                      <div className="w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] rounded-[16px] overflow-hidden flex items-center justify-center shrink-0"><img src={g.img} className="w-full h-full object-cover" /></div>
                      <div className="min-w-0"><p className="font-bold text-[15px] truncate">{g.name}</p><p className="text-zinc-400 text-[12px] truncate">{g.pub} • {g.desc}</p></div>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <button onClick={backToList} className="text-[34px] sm:text-[42px] leading-none font-black text-white hover:text-sky-300 active:scale-90 transition -ml-1">←</button>
                <div className="flex items-center gap-3 sm:gap-4 mt-3 bg-[#0e1e28] border border-white/[0.08] rounded-[22px] p-3.5 sm:p-4">
                  <div className="w-[64px] h-[64px] sm:w-[80px] sm:h-[80px] shrink-0 rounded-[18px] overflow-hidden flex items-center justify-center"><img src={selectedGameInfo?.img} className="w-full h-full object-cover" /></div>
                  <div className="min-w-0 flex-1"><h1 className="font-extrabold text-[21px] sm:text-[25px] leading-tight truncate">{selectedGame}</h1><p className="text-zinc-400 text-[12px] sm:text-[13px] mt-0.5 truncate">{selectedGameInfo?.pub} • {selectedGameInfo?.desc}</p><p className="text-[11px] sm:text-[12px] mt-1.5"><span className="bg-emerald-400/15 text-emerald-300 px-2 py-1 rounded-full font-semibold">🟢 Server {server} Online</span> <span className="text-zinc-500 ml-1">Proses 1-5 menit • Garansi Masuk</span></p></div>
                </div>

                <div id="input-id-box" className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
                  <div className="flex items-center gap-3 bg-[#2a3a45] px-4 py-3"><span className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-[14px]">1</span><p className="font-bold text-[14px] sm:text-[16px]">Masukkan Data Akun</p></div>
                  <div className="p-4 flex flex-col sm:flex-row gap-3">
                    <div className="sm:max-w-[260px] w-full">
                      <label className="text-[13px] text-zinc-300 font-semibold">{rule.labelId}</label>
                      <input value={userId} onChange={(e) => setUserId(e.target.value.replace(/[^0-9a-zA-Z#]/g, ""))} maxLength={selectedGame === "Valorant" || selectedGame === "Roblox" ? 20 : 10} inputMode="numeric" placeholder={rule.phId} className="w-full mt-1.5 bg-[#2a3a45] border border-white/10 rounded-xl px-3.5 py-3 outline-none placeholder:text-zinc-500 focus:border-sky-300 text-[14px] font-medium" />
                    </div>
                    {rule.needZone && (
                      <div className="sm:max-w-[220px] w-full">
                        <label className="text-[13px] text-zinc-300 font-semibold">{rule.labelZone}</label>
                        <input value={zoneId} onChange={(e) => setZoneId(e.target.value.slice(0, 10))} maxLength={10} placeholder={rule.phZone} className="w-full mt-1.5 bg-[#2a3a45] border border-white/10 rounded-xl px-3.5 py-3 outline-none placeholder:text-zinc-500 focus:border-sky-300 text-[14px] font-medium" />
                      </div>
                    )}
                  </div>
                  {!isIdValid && <p className="px-4 pb-3 text-[12px] text-amber-300 font-medium">⚠️ {rule.needZone ? "Isi ID + Zone dulu!" : "Isi ID dulu!"}</p>}
                  {isIdValid && <p className="px-4 pb-3 text-[12px] text-emerald-300 font-medium">✓ {rule.labelId}: {userId} {rule.needZone ? `• ${rule.labelZone}: ${zoneId}` : ""}</p>}
                  <div className="px-4 pb-4 flex gap-2 flex-wrap">
                    {["Indo", "Global", "Malaysia", "Singapore", "Asia"].map((s) => (
                      <button key={s} onClick={() => setServer(s)} className={`px-3.5 py-2 rounded-full text-[12px] font-bold border ${server === s ? "bg-sky-400 text-black border-sky-400" : "bg-white/[0.06] border-white/10 text-zinc-300"}`}>{s}</button>
                    ))}
                  </div>
                </div>

                {flashProducts.length > 0 && (
                  <div className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
                    <div className="flex items-center gap-2 sm:gap-3 bg-[#2a3a45] px-4 py-3"><span className="text-[20px]">⚡</span><p className="font-bold">FLASH SALE - WDP PALING MURAH!</p><span className="text-[10px] sm:text-[11px] bg-red-500 px-2 py-0.5 rounded-full font-bold animate-pulse">Berakhir 23:59</span></div>
                    <div className="p-4 grid grid-cols-2 md:grid-cols-3 gap-3">
                      {flashProducts.map((p) => {
                        const isSel = selectedProduct?.id === p.id;
                        return (
                          <button key={p.id} onClick={() => setSelectedProduct(p)} className={`relative text-left rounded-[16px] p-3 sm:p-3.5 border-2 ${isSel ? "border-orange-500 bg-orange-500/10" : "border-orange-400/40 bg-[#24333d]"}`}>
                            <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full">{discBadge(p)} OFF</span>
                            <div className="flex items-center justify-between gap-2 mt-5">
                              <p className="font-bold text-[12px] sm:text-[13px] leading-snug min-w-0 flex-1">{p.item}</p>
                              <img src={p.img} alt={p.item} className={pngLogo} />
                            </div>
                            <p className="text-orange-400 font-black text-[15px] sm:text-[16px] mt-1">Rp {p.price.toLocaleString("id-ID")} <span className="text-[11px] text-emerald-300 font-bold">Hemat Rp {(p.oldPrice - p.price).toLocaleString("id-ID")}</span></p>
                            <p className="text-zinc-500 line-through text-[11px] sm:text-[12px]">Rp {p.oldPrice.toLocaleString("id-ID")}</p>
                            <div className="w-full h-2 bg-black/40 rounded-full mt-2 overflow-hidden"><div className="h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full" style={{ width: "78%" }} /></div>
                            <p className="text-[10px] sm:text-[11px] text-zinc-400 mt-1">🔥 7.840 / 10.000 terjual - buruan!</p>
                            {isSel && <span className="absolute -top-2 -left-1 bg-emerald-400 text-black text-[11px] font-bold px-2 py-0.5 rounded-full">✓ Dipilih</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
                  <div className="flex items-center gap-3 bg-[#2a3a45] px-4 py-3"><span className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold">2</span><p className="font-bold">Pilih Nominal - Makin Gede Makin Hemat!</p></div>
                  <div className="p-3 sm:p-4">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {catsForGame.map((c) => (
                        <button key={c} onClick={() => setCatFilter(c)} className={`whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-semibold border ${catFilter === c ? "bg-white text-black border-white" : "bg-white/[0.05] border-white/[0.09] text-zinc-300"}`}>{c}</button>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-4">
                      {gameProducts.map((p) => {
                        const ok = p.server.includes(server);
                        const isSel = selectedProduct?.id === p.id;
                        return (
                          <div key={p.id} onClick={() => setSelectedProduct(p)} className={`relative flex flex-col h-full rounded-[18px] p-3 sm:p-4 border cursor-pointer transition ${isSel ? "bg-[#122a36] border-sky-300/60" : "bg-[#0e1e28] border-white/[0.08] hover:border-sky-300/40"}`}>
                            {discBadge(p) && <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full">{discBadge(p)}</span>}
                            <div className="flex items-center justify-between gap-2 mt-5">
                              <div className="min-w-0 flex-1">
                                <p className="text-[10px] sm:text-[11px] tracking-wider text-zinc-500 font-semibold">{p.cat.toUpperCase()}</p>
                                <p className="font-bold text-[13px] sm:text-[14px] leading-snug mt-0.5">{p.item}</p>
                                <p className="text-[11px] text-zinc-500 mt-1">Server: {p.server.join(" • ")}</p>
                              </div>
                              <img src={p.img} alt={p.item} className={pngLogo} />
                            </div>
                            {p.tag && <span className={`self-start mt-2 text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-full ${p.tag === "FIRST" ? "bg-amber-300 text-black" : "bg-white/10 text-zinc-300"}`}>{p.tag}</span>}
                            <div className="mt-auto pt-3"><p className="font-bold text-[14px] sm:text-[15px]">Rp {p.price.toLocaleString("id-ID")}</p><p className="text-zinc-500 line-through text-[11px]">Rp {p.oldPrice.toLocaleString("id-ID")} <span className="text-emerald-300 no-underline font-bold">Hemat Rp {(p.oldPrice - p.price).toLocaleString("id-ID")}</span></p>
                              <div className="flex flex-col sm:flex-row gap-2 mt-2">
                                <button onClick={(e) => { e.stopPropagation(); ok && addToCart(p); }} disabled={!ok} className={`flex-1 py-2.5 rounded-full font-bold text-[11px] sm:text-[12px] ${!ok ? "bg-white/[0.07] text-zinc-500" : addedId === p.id ? "bg-emerald-400 text-black" : "bg-white text-black"}`}>{!ok ? `Gak ada di ${server}` : addedId === p.id ? "✓ Ditambah" : "+ Keranjang"}</button>
                                <button onClick={(e) => { e.stopPropagation(); ok && (setSelectedProduct(p), setShowCheckout(true), setPayStep("detail")); }} disabled={!ok} className={`flex-1 py-2.5 rounded-full font-bold text-[11px] sm:text-[12px] ${!ok ? "bg-white/[0.07] text-zinc-500" : "bg-gradient-to-r from-sky-400 to-emerald-400 text-black"}`}>Beli Sekarang</button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {selectedProduct && (
                  <div className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
                    <div className="flex items-center gap-3 bg-[#2a3a45] px-4 py-3"><span className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold">3</span><p className="font-bold">Pembayaran - Bisa Semua!</p><span className="text-[11px] bg-emerald-400/20 text-emerald-300 px-2 py-1 rounded-full">Tanpa Biaya Admin</span></div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-2">
                        {["QRIS", "DANA", "OVO", "GoPay", "Bank Transfer", "Pulsa"].map((pay) => (
                          <button key={pay} onClick={() => setPayment(pay)} className={`px-4 py-2 rounded-full text-[13px] font-semibold border ${payment === pay ? "bg-white text-black border-white" : "bg-white/[0.05] border-white/10 text-zinc-300"}`}>{pay}</button>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-5 pt-4 border-t border-white/[0.08]">
                        <p className="text-[14px] text-zinc-400 text-center sm:text-left">Total: <span className="text-white font-bold text-[20px]">Rp {selectedProduct.price.toLocaleString("id-ID")}</span> • {selectedProduct.item} • Hemat Rp {(selectedProduct.oldPrice - selectedProduct.price).toLocaleString("id-ID")}</p>
                        <button onClick={() => { setShowCheckout(true); setPayStep("detail"); }} className="w-full sm:w-auto bg-gradient-to-r from-sky-400 to-emerald-400 text-black px-7 py-3 rounded-full font-bold text-[14px]">Checkout Sekarang →</button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {page === "akun" && (
          <div className="pt-10 text-center max-w-[560px] mx-auto px-2">
            <p className="text-[44px]">👾</p><h1 className="font-extrabold text-[27px] sm:text-[29px] mt-3">Akun Game Sultan - Segera Hadir!</h1>
            <p className="text-zinc-400 mt-2 text-[14px] font-medium">Lagi kita kurasi satu-satu biar 100% aman, no tipu-tipu, full garansi. Top up dulu aja sambil nunggu!</p>
            <button onClick={() => goPage("topup")} className="mt-6 bg-gradient-to-r from-sky-400 to-emerald-400 text-black px-6 py-3 rounded-full font-bold text-[14px]">Balik ke Top Up →</button>
          </div>
        )}
        {page === "promo" && (
          <div className="pt-6 sm:pt-7">
            <h1 className="font-extrabold text-[25px] sm:text-[27px]">Promo Malam Minggu - Jangan Sampai Ketinggalan!</h1>
            <div className="grid md:grid-cols-2 gap-3.5 mt-5">
              <div className="bg-gradient-to-br from-sky-400 to-emerald-400 text-black rounded-[22px] p-5 sm:p-6"><p className="font-extrabold text-[21px] sm:text-[23px] leading-tight">First Top Up<br />Diskon 50%!</p><p className="text-black/70 text-[14px] mt-2 font-medium">Buat kamu yang baru pertama kali top up - paling murah se-Indonesia!</p><button onClick={() => goPage("dashboard")} className="mt-5 bg-black text-white px-5 py-2.5 rounded-full font-bold text-[13px]">Klaim Sekarang →</button></div>
              <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[22px] p-5 sm:p-6"><p className="font-extrabold text-[21px] sm:text-[23px] leading-tight">Beli 2x WDP<br />Gratis 1x?!</p><p className="text-zinc-400 text-[14px] mt-2 font-medium">Chat admin di WA buat klaim promo WDP paling gila ini.</p><button onClick={() => goPage("topup")} className="mt-5 bg-white text-black px-5 py-2.5 rounded-full font-bold text-[13px]">Lihat WDP →</button></div>
            </div>
          </div>
        )}
        {page === "riwayat" && (
          <div className="pt-6 sm:pt-7 max-w-[700px]">
            <h1 className="font-extrabold text-[25px] sm:text-[27px]">Riwayat Transaksi</h1>
            <p className="text-zinc-400 text-[14px] mt-1 font-medium">{history.length} transaksi • Ke-save otomatis, refresh gak ilang.</p>
            {history.length === 0 ? (
              <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-6 mt-5 text-center"><p className="text-[32px]">🧾</p><p className="text-zinc-400 text-[14px] mt-2 font-medium">Belum ada transaksi. Yuk top up pertama kamu, diskon 50%!</p><button onClick={() => goPage("dashboard")} className="mt-4 bg-white text-black px-5 py-2.5 rounded-full font-bold text-[13px]">Mulai Top Up - Diskon 50%</button></div>
            ) : (
              <div className="space-y-3 mt-5">
                {history.map((h) => (
                  <div key={h.id} className="bg-[#0e1e28] border border-white/[0.08] rounded-[18px] p-4">
                    <div className="flex justify-between items-start gap-2"><div className="min-w-0"><p className="font-bold text-[14px]">{h.game} - {h.item}</p><p className="text-zinc-400 text-[12px] mt-0.5">{h.id} • {h.date}</p><p className="text-zinc-400 text-[12px]">ID: {h.userId} {h.zoneId ? `• Zone: ${h.zoneId}` : ""} • Server {h.server} • {h.payment}</p></div><span className="bg-emerald-400/15 text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">{h.status}</span></div>
                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/[0.07]"><span className="font-bold">Rp {h.price.toLocaleString("id-ID")}</span><button onClick={() => showToast("📩 Bukti dikirim ke WA (simulasi)")} className="text-sky-300 text-[13px] font-semibold">Kirim Bukti →</button></div>
                  </div>
                ))}
                <button onClick={() => { setHistory([]); showToast("Riwayat dihapus"); }} className="w-full text-center text-zinc-500 text-[13px] py-2">Hapus Riwayat</button>
              </div>
            )}
          </div>
        )}
        {page === "cart" && (
          <div className="pt-6 sm:pt-7 max-w-[760px]">
            <h1 className="font-extrabold text-[25px] sm:text-[27px]">Keranjang Kamu</h1>
            {cart.length === 0 ? (
              <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-8 mt-5 text-center"><p className="text-[36px]">🛒</p><p className="text-zinc-400 mt-2 text-[14px] font-medium">Masih kosong. Pilih game dulu yuk, lagi banyak diskon!</p><button onClick={() => goPage("dashboard")} className="mt-4 bg-gradient-to-r from-sky-400 to-emerald-400 text-black px-5 py-2.5 rounded-full font-bold text-[13px]">Pilih Game →</button></div>
            ) : (
              <div className="mt-5 space-y-3">
                {cart.map((p) => (
                  <div key={p.id} className="bg-[#0e1e28] border border-white/[0.08] rounded-[18px] p-4 flex justify-between items-center gap-3">
                    <div className="flex gap-3 items-center min-w-0"><img src={p.img} className="w-[44px] h-[44px] object-contain shrink-0" /><div className="min-w-0"><p className="font-bold text-[13px] sm:text-[14px] truncate">{p.game} - {p.item}</p><p className="text-zinc-400 text-[12px]">Server {server} • {p.cat}</p></div></div>
                    <div className="flex items-center gap-3 shrink-0"><p className="font-bold text-[13px] sm:text-[15px]">Rp {p.price.toLocaleString("id-ID")}</p><button onClick={() => setCart(cart.filter((x) => x.id !== p.id))} className="text-zinc-500 hover:text-red-400 text-[20px]">×</button></div>
                  </div>
                ))}
                <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[18px] p-4">
                  <div className="flex justify-between text-[14px] text-zinc-400"><span>Subtotal</span><span className="text-white font-bold">Rp {total.toLocaleString("id-ID")}</span></div>
                  <div className="flex justify-between text-[14px] text-zinc-400 mt-1"><span>Biaya admin</span><span className="text-emerald-300 font-bold">GRATIS</span></div>
                  <div className="flex justify-between mt-3 pt-3 border-t border-white/[0.08]"><span className="font-bold">Total</span><span className="font-bold text-[18px]">Rp {total.toLocaleString("id-ID")}</span></div>
                  <div className="flex flex-col sm:flex-row gap-2 mt-4">
                    <input value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="ID Game (wajib)" className="flex-1 bg-white/[0.07] border border-white/10 rounded-full px-4 py-3 text-[14px] outline-none placeholder:text-zinc-500" />
                    <button onClick={() => { setShowCheckout(true); setPayStep("detail"); }} className="bg-gradient-to-r from-sky-400 to-emerald-400 text-black px-6 py-3 rounded-full font-bold text-[14px] whitespace-nowrap">Checkout →</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {showCheckout && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => { setShowCheckout(false); setPayStep("detail"); }}>
          <div className="bg-[#0e1e28] border border-white/10 rounded-t-[24px] sm:rounded-[24px] w-full max-w-[480px] p-5 sm:p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {payStep === "detail" && (
              <>
                <div className="flex justify-between items-center"><h3 className="font-bold text-[18px] sm:text-[19px]">Konfirmasi Pesanan</h3><button onClick={() => setShowCheckout(false)} className="text-zinc-400 text-[24px] leading-none">×</button></div>
                <div className="mt-4 space-y-2 text-[14px]">
                  <div className="flex justify-between gap-3"><span className="text-zinc-400">Game</span><span className="font-semibold text-right">{selectedProduct?.game || "Keranjang"}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-zinc-400">Item</span><span className="font-semibold text-right">{selectedProduct ? selectedProduct.item : `${cart.length} item`}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-zinc-400">ID</span><span className="font-semibold">{userId || "-"}{zoneId ? ` (${zoneId})` : ""}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-400">Server</span><span className="font-semibold">{server}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-400">Bayar via</span><span className="font-semibold">{payment}</span></div>
                  <div className="flex justify-between pt-3 border-t border-white/10"><span className="font-bold">Total</span><span className="font-bold text-[18px] text-emerald-300">Rp {(selectedProduct ? selectedProduct.price : total).toLocaleString("id-ID")}</span></div>
                </div>
                <button onClick={handleConfirmCheckout} className="w-full mt-5 bg-gradient-to-r from-sky-400 to-emerald-400 text-black py-3.5 rounded-full font-bold text-[14px]">Lanjut ke Pembayaran →</button>
              </>
            )}
            {payStep === "qris" && (
              <div className="text-center">
                <h3 className="font-bold text-[19px]">Bayar via {payment}</h3>
                <p className="text-zinc-400 text-[13px] mt-1">Scan QR ini dari aplikasi {payment} kamu</p>
                <div className="bg-white rounded-[20px] p-4 w-[220px] mx-auto mt-4">
                  <div className="w-full aspect-square bg-[repeating-linear-gradient(45deg,#000_0_4px,transparent_4px_8px)] rounded-xl flex items-center justify-center">
                    <div className="bg-white p-3 rounded-xl text-center"><p className="text-black font-black text-[22px] leading-none">QRIS</p><p className="text-black text-[11px] font-bold mt-1">malam.minggu</p><p className="text-black text-[12px] font-bold">Rp {(selectedProduct ? selectedProduct.price : total).toLocaleString("id-ID")}</p></div>
                  </div>
                </div>
                <button onClick={handleConfirmCheckout} className="w-full mt-4 bg-gradient-to-r from-sky-400 to-emerald-400 text-black py-3.5 rounded-full font-bold text-[14px]">Saya Sudah Bayar →</button>
                <button onClick={() => setPayStep("detail")} className="w-full mt-2 text-zinc-400 text-[13px]">← Balik</button>
              </div>
            )}
            {payStep === "success" && (
              <div className="text-center py-4">
                <p className="text-[56px]">✅</p>
                <h3 className="font-bold text-[22px] mt-2">Pembayaran Berhasil!</h3>
                <p className="text-zinc-400 text-[14px] mt-1">Diamond lagi diproses, biasanya masuk 1-5 menit. Cek game kamu!</p>
                <button onClick={handleConfirmCheckout} className="w-full mt-5 bg-gradient-to-r from-sky-400 to-emerald-400 text-black py-3.5 rounded-full font-bold text-[14px]">Lihat Riwayat →</button>
              </div>
            )}
          </div>
        </div>
      )}

      {showHelp && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4" onClick={() => setShowHelp(null)}>
          <div className="mm-menu bg-[#0e1e28] border border-white/10 rounded-[24px] w-full max-w-[440px] p-5" onClick={(e) => e.stopPropagation()}>
            {showHelp === "cara-topup" && (<><h3 className="font-extrabold text-[19px]">Cara Top Up - 3 Langkah Doang!</h3><div className="mt-3 space-y-3 text-[14px] text-zinc-300 font-medium"><p><b className="text-white">1. Pilih Game & Nominal</b><br />Klik game-nya, pilih Diamond / UC / VP yang lu mau.</p><p><b className="text-white">2. Isi ID Game</b><br />ID ada di profil game lu, bukan nickname. Cek 2x biar gak salah kirim.</p><p><b className="text-white">3. Bayar & Tunggu 1-5 Menit</b><br />Bisa QRIS, DANA, OVO, GoPay. Diamond langsung masuk otomatis.</p></div><button onClick={() => { setShowHelp(null); goPage("topup"); }} className="w-full mt-4 bg-gradient-to-r from-sky-400 to-emerald-400 text-black py-3 rounded-full font-bold">Mulai Top Up →</button></>)}
            {showHelp === "cek-id" && (<><h3 className="font-extrabold text-[19px]">Cara Cek ID Game</h3><div className="mt-3 space-y-2 text-[14px] text-zinc-300 font-medium"><p><b className="text-white">Mobile Legends:</b> Profil → ID + Zone di bawah foto (contoh: 1234567890 (1234))</p><p><b className="text-white">Free Fire:</b> Profil → ID di bawah nickname</p><p><b className="text-white">PUBG:</b> Profil → ID angka panjang</p><p><b className="text-white">Valorant:</b> Riot ID + #tag (contoh: Nama#1234)</p><p><b className="text-white">Genshin / Honkai:</b> UID 9 angka di pojok kanan bawah</p></div><button onClick={() => { setShowHelp(null); goToIdHelp(); }} className="w-full mt-4 bg-white text-black py-3 rounded-full font-bold">Coba Isi ID Sekarang →</button></>)}
            <button onClick={() => setShowHelp(null)} className="w-full mt-2 text-zinc-400 text-[13px]">Tutup</button>
          </div>
        </div>
      )}

      {toast && <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-white text-black px-5 py-3 rounded-full font-semibold text-[13px] shadow-2xl whitespace-nowrap max-w-[90vw] overflow-hidden text-ellipsis">{toast}</div>}

      <footer className="border-t border-white/[0.07] bg-gradient-to-b from-[#0e1e28] to-[#060f16]">
        <div className="max-w-[1240px] mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row justify-between gap-6">
            <div>
              <p className="font-extrabold text-[23px]">malam<span className="text-sky-300">.</span><span className="text-sky-400">minggu</span></p>
              <p className="text-zinc-400 text-[13px] mt-1 max-w-[320px] font-medium">Tempat top up game paling murah, paling cepet, paling aman se-Indonesia. Udah dipercaya 12.400+ gamers tiap hari.</p>
              <div className="flex gap-2 mt-3">
                <span className="bg-emerald-400/15 text-emerald-300 px-3 py-1.5 rounded-full text-[12px] font-bold">🟢 Online 24 Jam</span>
                <span className="bg-amber-400/15 text-amber-300 px-3 py-1.5 rounded-full text-[12px] font-bold">⭐ 4.9/5</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8 text-[13px]">
              <div><p className="font-bold text-white mb-2">Game Populer</p><div className="flex flex-col gap-1 items-start">{gamesList.slice(0, 4).map((g) => (<button key={g.name} onClick={() => openGame(g.name)} className="text-zinc-400 hover:text-white text-left">{g.name} →</button>))}</div></div>
              <div><p className="font-bold text-white mb-2">Bantuan</p><div className="flex flex-col gap-1 items-start">
                <button onClick={() => setShowHelp("cara-topup")} className="text-zinc-400 hover:text-white text-left">Cara Top Up →</button>
                <button onClick={() => goToIdHelp()} className="text-zinc-400 hover:text-white text-left">Cek ID Game →</button>
                <button onClick={() => goPage("riwayat")} className="text-zinc-400 hover:text-white text-left">Lacak Pesanan →</button>
                <button onClick={() => window.open("https://wa.me/6281234567890?text=Halo%20min,%20mau%20tanya%20top%20up", "_blank")} className="text-zinc-400 hover:text-white text-left">Chat WA Admin →</button>
              </div></div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between gap-2 mt-8 pt-4 border-t border-white/[0.07] text-zinc-500 text-[12px]">
            <span>malam.minggu • Top up game cepat, aman, murah • Server {server} • © 2026</span>
            <span>⚡ Rata-rata masuk 1-5 menit • Garansi 100% uang kembali</span>
          </div>
        </div>
      </footer>
    </div>
  );
}