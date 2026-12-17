import FirstTopupCard from "../components/common/FirstTopupCard";
import { gamesList } from "../data/games";

const popularOrder = [
  "Mobile Legends",
  "Free Fire",
  "PUBG Mobile",
  "Honor of Kings",
  "Genshin Impact",
  "Honkai Star Rail",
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

  const GameCard = ({ game, compact = false }) => (
    <button
      key={game.name}
      onClick={() => openGame(game.name)}
      className={`group overflow-hidden rounded-xl border border-[#26364f] bg-[#111c30] text-left transition duration-200 hover:-translate-y-0.5 hover:border-blue-500 ${
        compact ? "" : ""
      }`}
    >
      <div className="relative h-[112px] overflow-hidden bg-[#18243a] sm:h-[118px]">
        <img
          src={game.img}
          alt={game.name}
          className="h-full w-full object-cover grayscale transition duration-300 group-hover:scale-[1.03] group-hover:grayscale-0"
        />

        <div className="absolute inset-0 bg-[#080e19]/25" />
      </div>

      <div className="bg-[#2563eb] px-3 py-2.5 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block truncate text-[14px] font-bold sm:text-[15px]">
              {game.name}
            </span>

            <span className="mt-0.5 block truncate text-[11px] font-medium text-blue-100">
              {game.pub}
            </span>
          </div>

          <span className="shrink-0 rounded-md bg-white/15 px-2 py-1 text-[10px] font-semibold text-white">
            ↗ {game.players || "0 hari ini"}
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <>
      <section className="pt-7 sm:pt-9">
        <p className="text-[11px] font-bold tracking-[1.8px] text-blue-400">
          ✦ TOP UP PALING MURAH SE-INDONESIA • 100% AMAN
        </p>

        <h1 className="mt-2 text-[30px] font-extrabold leading-tight tracking-tight sm:text-[42px]">
          Top Up 1 Menit
          <br />
          Langsung Masuk,
          <br />
          <span className="text-blue-600">Gak Pake Nunggu!</span>
        </h1>

        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-slate-400 sm:text-[15px]">
          Pilih game favoritmu, tentukan nominal, lalu selesaikan pembayaran
          dengan mudah.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-[12px] font-semibold">
          <span className="rounded-md border border-[#26364f] bg-[#111c30] px-3 py-2 text-slate-300">
            Proses 1-5 Menit
          </span>

          <span className="rounded-md border border-[#26364f] bg-[#111c30] px-3 py-2 text-slate-300">
            Garansi 100%
          </span>

          <span className="rounded-md border border-[#26364f] bg-[#111c30] px-3 py-2 text-slate-300">
            Harga Termurah
          </span>
        </div>
      </section>

      <section className="mt-9 sm:mt-11">
        <div className="mb-4">
          <h2 className="text-[19px] font-extrabold sm:text-[22px]">
            🔥 Paling Laris Sekarang
          </h2>

          <p className="mt-1 text-[12px] text-slate-400 sm:text-[13px]">
            Beberapa produk yang paling populer saat ini.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {popularGames.slice(0, 6).map((game) => (
            <GameCard key={game.name} game={game} compact />
          ))}
        </div>
      </section>

      <section className="mt-9 sm:mt-11">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-[19px] font-extrabold sm:text-[22px]">
              Top Up Game
            </h2>

            <p className="mt-1 text-[12px] text-slate-400 sm:text-[13px]">
              Pilih game untuk melihat produk dan nominal top up.
            </p>
          </div>

          <span className="text-[12px] text-slate-500">
            {filteredGames.length} game tersedia
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredGames.map((game) => (
            <button
              key={game.name}
              onClick={() => openGame(game.name)}
              className="group relative min-h-[220px] overflow-hidden rounded-xl border border-[#26364f] bg-[#111c30] text-left transition hover:-translate-y-0.5 hover:border-blue-500"
            >
              <div className="h-[174px] overflow-hidden bg-[#18243a]">
                <img
                  src={game.img}
                  alt={game.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              <div className="border-t border-[#26364f] px-3 py-3">
                <p className="truncate text-[13px] font-bold text-slate-100 sm:text-[14px]">
                  {game.name}
                </p>

                <p className="mt-1 truncate text-[11px] text-slate-400">
                  {game.pub}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filteredGames.length === 0 && (
          <p className="rounded-xl border border-[#26364f] bg-[#111c30] p-6 text-center text-sm text-slate-400">
            Game tidak ditemukan.
          </p>
        )}
      </section>

      <section className="mt-10 sm:mt-12">
        <h2 className="text-[19px] font-extrabold sm:text-[22px]">
          First Top Up — Diamond / UC / VP
        </h2>

        <p className="mt-1 text-[12px] text-slate-400">
          Penawaran khusus untuk pembelian pertama.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {firstDiamond.slice(0, 8).map((product) => (
            <FirstTopupCard
              key={product.id}
              product={product}
              addedId={addedId}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <section className="mt-9 sm:mt-11">
        <h2 className="text-[19px] font-extrabold sm:text-[22px]">
          First Top Up — Pass & Membership
        </h2>

        <p className="mt-1 text-[12px] text-slate-400">
          WDP, Starlight, Booyah Pass, Welkin, dan lainnya.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {firstPass.slice(0, 8).map((product) => (
            <FirstTopupCard
              key={product.id}
              product={product}
              addedId={addedId}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>
    </>
  );
}
