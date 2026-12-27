export const gamesList = [
  { name: "Mobile Legends", pub: "Moonton", desc: "Diamond • WDP • Starlight", img: "/games/image.jpg", color: "from-sky-400 to-emerald-400", players: "2.4k hari ini" },
  { name: "Free Fire", pub: "Garena", desc: "Diamond • Booyah Pass", img: "/games/image.png", color: "from-orange-400 to-amber-500", players: "1.8k hari ini" },
  { name: "PUBG Mobile", pub: "Tencent Games", desc: "UC • Royale Pass", img: "/games/pubg1.jpg", color: "from-yellow-400 to-orange-500", players: "980 hari ini" },
  { name: "Valorant", pub: "Riot Games", desc: "VP • Battle Pass", img: "/games/valo1.jpg", color: "from-rose-500 to-red-600", players: "750 hari ini" },
  { name: "Genshin Impact", pub: "HoYoverse", desc: "Genesis • Welkin Moon", img: "/games/genshin1.jpg", color: "from-cyan-300 to-sky-500", players: "620 hari ini" },
  { name: "Honkai Star Rail", pub: "HoYoverse", desc: "Oneiric • Supply Pass", img: "/games/honkai1.jpg", color: "from-violet-400 to-purple-600", players: "410 hari ini" },
  { name: "Honor of Kings", pub: "Tencent Games", desc: "Token • Weekly Card", img: "/games/hok1.jpg", color: "from-amber-300 to-yellow-500", players: "520 hari ini" },
  { name: "Roblox", pub: "Roblox Corp", desc: "Robux • Premium", img: "/games/roblox1.jpg", color: "from-zinc-300 to-zinc-500", players: "890 hari ini" },
  { name: "Call of Duty Mobile", pub: "Roblox Corp", desc: "Robux • Premium", img: "/games/cod1.jpg", color: "from-zinc-300 to-zinc-500", players: "890 hari ini" },
  { name: "BLEACH: Soul Resonance", pub: "Nuvers", desc: "Spiritual Jade • Monthly Card", img: "/games/bleach1.jpg", color: "from-zinc-300 to-zinc-500", players: "890 hari ini" },
];

export const gameRules = {
  "Mobile Legends": { needZone: true, labelId: "ID Game", labelZone: "Zone ID", phId: "Contoh: 1234567890", phZone: "Contoh: 1234" },
  "Free Fire": { needZone: false, labelId: "ID Free Fire", labelZone: "", phId: "Contoh: 2233445566", phZone: "" },
  "PUBG Mobile": { needZone: false, labelId: "ID PUBG", labelZone: "", phId: "Contoh: 5123456789", phZone: "" },
  "Valorant": { needZone: false, labelId: "Riot ID", labelZone: "", phId: "Contoh: Nama#1234", phZone: "" },
  "Genshin Impact": { needZone: true, labelId: "UID Genshin", labelZone: "Server", phId: "Contoh: 812345678", phZone: "Asia / America" },
  "Honkai Star Rail": { needZone: true, labelId: "UID Honkai", labelZone: "Server", phId: "Contoh: 812345678", phZone: "Asia / America" },
  "Honor of Kings": { needZone: false, labelId: "ID HoK", labelZone: "", phId: "Contoh: 123456789", phZone: "" },
  "Roblox": { needZone: false, labelId: "Username Roblox", labelZone: "", phId: "Contoh: bocil_sultan", phZone: "" },
};

export const serversList = ["Indonesia", "Global", "Malaysia", "Singapore", "Asia"];

export const paymentMethods = ["QRIS", "DANA", "OVO", "GoPay", "Bank Transfer", "Pulsa"];
