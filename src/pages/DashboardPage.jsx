import FirstTopupCard from "../components/common/FirstTopupCard";
import { gamesList } from "../data/games";

const popularOrder = ["Mobile Legends", "Free Fire", "PUBG Mobile"];

const categories = [
  "Semua",
  "Specialist MLBB",
  "Specialist FF",
  "Specialist PUBG",
  "Specialist Valorant",
  "Specialist Genshin",
];

export default function DashboardPage({
  search,
  setSearch,
  openGame,
  firstDiamond,
  firstPass,
  addedId,
  addToCart,
}) {
  const filteredGames = gamesList.filter((game) =>
    game.name.toLowerCase().includes(search.toLowerCase())
  );

  const popularGames = popularOrder
    .map((name) => gamesList.find((game) => game.name === name))
    .filter(Boolean);

  // CARD 1 - LANDSCAPE (POPULER) - UDAH DI-CENTER
  const PopularCard = ({ game }) => (
    <button
      onClick={() => openGame(game.name)}
      className="group mx-auto w-full max-w-[350px] overflow-hidden rounded-2xl bg-[#111c30] text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-[100px] w-full overflow-hidden bg-[#18243a]">
        <img
          src={game.img}
          alt={game.name}
          className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
      </div>
      <div className="relative flex min-h-[60px] items-center bg-[#147de0] px-4 py-3 transition-colors duration-300 group-hover:bg-[#2196f3]">
        <h3 className="truncate text-[15px] font-bold text-white sm:text-[17px]">
          {game.name}
        </h3>
        <span className="ml-auto shrink-0 text-xl font-bold text-white/70 transition-transform group-hover:translate-x-1">
          →
        </span>
      </div>
    </button>
  );

  // CARD 2 - PORTRAIT ALA TAKAPEDIA
  const GameCard = ({ game }) => (
    <button
      onClick={() => openGame(game.name)}
      className="group relative w-[190px] overflow-hidden rounded-2xl bg-[#111c30] text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_-12px_rgba(14,165,233,0.35)]"
    >
      <div className="relative aspect-[8/9] w-full overflow-hidden bg-[#18243a]">
        <img
          src={game.img}
          alt={game.name}
          className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="flex min-h-[58px] items-center justify-between gap-2 bg-[#147de0] px-3 py-3 transition-colors duration-300 group-hover:bg-[#2196f3] sm:px-4">
        <h3 className="truncate text-[13px] font-bold text-white sm:text-[15px]">
          {game.name}
        </h3>
      </div>
    </button>
  );

  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
      {/* HERO */}
      <section className="pt-7 sm:pt-9">
        <p className="text-[11px] font-bold tracking-[1.8px] text-sky-400">
          ✦ TOP UP PALING MURAH SE-INDONESIA • 100% AMAN
        </p>
        <h1 className="mt-2 text-[30px] font-extrabold leading-[1.05] tracking-tight sm:text-[42px]">
          Top Up 1 Menit
          <br />
          Langsung Masuk,
          <br />
          <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
            Gak Pake Nunggu!
          </span>
        </h1>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-slate-400 sm:text-[15px]">
          Pilih game favoritmu, tentukan nominal, lalu selesaikan pembayaran dengan mudah.
        </p>

        <div className="relative mt-5 max-w-2xl">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[18px] text-slate-400">⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari game..."
            className="w-full rounded-full border border-[#26364f] bg-[#111c30] py-3.5 pl-11 pr-4 text-[14px] text-white outline-none placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((c, i) => (
            <button
              key={c}
              onClick={() => setSearch(c === "Semua" ? "" : c.replace("Specialist ", ""))}
              className={`rounded-full border px-3.5 py-2 text-[12px] font-bold transition active:scale-95 ${
                i === 0
                  ? "border-sky-400 bg-sky-500 text-white"
                  : "border-[#26364f] bg-[#111c30] text-slate-300 hover:border-sky-400/60 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-[12px] font-semibold">
          <span className="rounded-md border border-[#26364f] bg-[#111c30] px-3 py-2 text-slate-300">⚡ Proses 1-5 Menit</span>
          <span className="rounded-md border border-[#26364f] bg-[#111c30] px-3 py-2 text-slate-300">🛡️ Garansi 100%</span>
          <span className="rounded-md border border-[#26364f] bg-[#111c30] px-3 py-2 text-slate-300">💰 Harga Termurah</span>
        </div>
      </section>

      {/* BAGIAN 1 - POPULER LANDSCAPE - UDAH CENTER */}
      <section className="mx-auto mt-12 w-full max-w-[1100px] px-5 sm:mt-16 sm:px-0">
        <div className="mb-6 text-center sm:text-left">
          <h2 className="text-[20px] font-extrabold sm:text-[25px]">🔥 Populer Sekarang!</h2>
          <p className="mt-1 text-[13px] text-slate-400 sm:text-[14px]">
            Berikut adalah beberapa game yang paling populer saat ini.
          </p>
        </div>
        <div className="grid grid-cols-1 justify-items-center gap-1 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          {popularGames.map((game) => (
            <PopularCard key={game.name} game={game} />
          ))}
        </div>
      </section>

      {/* BAGIAN 2 - SEMUA GAME PORTRAIT - UDAH SAMA KAYA LANDSCAPE */}
<section className="mx-auto mt-12 w-full max-w-[1100px] px-5 sm:mt-16 sm:px-0">
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h2 className="text-[20px] font-extrabold sm:text-[25px]">Top Up Games</h2>
      <p className="mt-1 text-[13px] text-slate-400 sm:text-[14px]">
        Pilih game favoritmu untuk melihat produk dan nominal top up.
      </p>
    </div>
    <span className="text-[12px] text-slate-500">{filteredGames.length} game tersedia</span>
  </div>

  {/* KUNCINYA DI SINI: gap & kolom disamain kaya landscape */}
  <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-3 lg:gap-y-6">
    {filteredGames.map((game) => (
      <GameCard key={game.name} game={game} />
    ))}
  </div>

  {filteredGames.length === 0 && (
    <p className="rounded-xl border border-[#26364f] bg-[#111c30] p-6 text-center text-sm text-slate-400">
      Game tidak ditemukan. Coba kata lain.
    </p>
  )}
</section>

      {/* FIRST TOP UP DIAMOND */}
      <section className="mt-12 sm:mt-16">
        <h2 className="text-[20px] font-extrabold sm:text-[25px]">First Top Up — Diamond / UC / VP</h2>
        <p className="mt-1 text-[12px] text-slate-400">Penawaran khusus untuk pembelian pertama.</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {firstDiamond.slice(0, 8).map((product) => (
            <FirstTopupCard key={product.id} product={product} addedId={addedId} onAddToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* FIRST TOP UP PASS */}
      <section className="mt-12 sm:mt-16">
        <h2 className="text-[20px] font-extrabold sm:text-[25px]">First Top Up — Pass & Membership</h2>
        <p className="mt-1 text-[12px] text-slate-400">WDP, Starlight, Booyah Pass, Welkin, dan lainnya.</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {firstPass.slice(0, 8).map((product) => (
            <FirstTopupCard key={product.id} product={product} addedId={addedId} onAddToCart={addToCart} />
          ))}
        </div>
      </section>
    </main>
  );
}