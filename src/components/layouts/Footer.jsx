import { gamesList } from "../../data/games";

export default function Footer({
  server,
  openGame,
  goPage,
  setShowHelp,
  goToIdHelp,
}) {
  return (
    <footer className="border-t border-[#26364f] bg-[#090d16]">
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="grid grid-cols-1 gap-9 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="lg:col-span-2">
            <button
              onClick={() => goPage("dashboard")}
              className="text-[24px] font-extrabold tracking-tight text-white"
            >
              malam<span className="text-blue-500">.</span>
              <span className="text-blue-400">minggu</span>
            </button>

            <p className="mt-3 max-w-[380px] text-[13px] leading-relaxed text-slate-400">
              Platform top up game untuk memenuhi kebutuhan gaming kamu.
              Proses cepat, harga bersahabat, dan transaksi praktis dalam
              satu tempat.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[11px] font-semibold text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Online 24 Jam
              </span>

              <span className="flex items-center gap-2 rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-[11px] font-semibold text-blue-400">
                <span>★</span>
                Rating 4.9/5
              </span>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[13px] font-bold text-white">
              Game Populer
            </h3>

            <div className="flex flex-col items-start gap-2.5">
              {gamesList.slice(0, 5).map((game) => (
                <button
                  key={game.name}
                  onClick={() => openGame(game.name)}
                  className="text-left text-[12px] text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
                >
                  {game.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[13px] font-bold text-white">
              Pusat Bantuan
            </h3>

            <div className="flex flex-col items-start gap-2.5">
              <button
                onClick={() => setShowHelp("cara-topup")}
                className="text-[12px] text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Cara Top Up
              </button>

              <button
                onClick={goToIdHelp}
                className="text-[12px] text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Cek ID Game
              </button>

              <button
                onClick={() => goPage("riwayat")}
                className="text-[12px] text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Lacak Pesanan
              </button>

              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/6281234567890?text=Halo%20min,%20mau%20tanya%20top%20up",
                    "_blank"
                  )
                }
                className="text-[12px] text-slate-400 transition hover:translate-x-1 hover:text-blue-400"
              >
                Hubungi Admin
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#26364f] py-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold text-slate-300">
                © 2026 malam.minggu
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                Top up game cepat, praktis, dan mudah.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
              <span className="rounded-md border border-[#26364f] bg-[#111827] px-2.5 py-1.5">
                Server: {server}
              </span>

              <span className="rounded-md border border-[#26364f] bg-[#111827] px-2.5 py-1.5">
                ⚡ Proses 1-5 Menit
              </span>

              <span className="rounded-md border border-[#26364f] bg-[#111827] px-2.5 py-1.5">
                Garansi Transaksi
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
