import { formatRupiah } from "../utils/format";

export default function RiwayatPage({ history, onClearHistory, goPage, showToast }) {
  return (
    <div className="pt-6 sm:pt-7 max-w-[700px]">
      <h1 className="font-extrabold text-[25px] sm:text-[27px]">Riwayat Transaksi</h1>
      <p className="text-zinc-400 text-[14px] mt-1 font-medium">
        {history.length} transaksi • Ke-save otomatis, refresh gak ilang.
      </p>

      {history.length === 0 ? (
        <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-6 mt-5 text-center">
          <p className="text-[32px]">🧾</p>
          <p className="text-zinc-400 text-[14px] mt-2 font-medium">
            Belum ada transaksi. Yuk top up pertama kamu, diskon 50%!
          </p>
          <button
            onClick={() => goPage("dashboard")}
            className="mt-4 bg-white text-black px-5 py-2.5 rounded-full font-bold text-[13px] cursor-pointer"
          >
            Mulai Top Up - Diskon 50%
          </button>
        </div>
      ) : (
        <div className="space-y-3 mt-5">
          {history.map((h) => (
            <div key={h.id} className="bg-[#0e1e28] border border-white/[0.08] rounded-[18px] p-4">
              <div className="flex justify-between items-start gap-2">
                <div className="min-w-0">
                  <p className="font-bold text-[14px]">
                    {h.game} - {h.item}
                  </p>
                  <p className="text-zinc-400 text-[12px] mt-0.5">
                    {h.id} • {h.date}
                  </p>
                  <p className="text-zinc-400 text-[12px]">
                    ID: {h.userId} {h.zoneId ? `• Zone: ${h.zoneId}` : ""} • Server {h.server} • {h.payment}
                  </p>
                </div>
                <span className="bg-emerald-400/15 text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0">
                  {h.status}
                </span>
              </div>

              <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/[0.07]">
                <span className="font-bold">{formatRupiah(h.price)}</span>
                <button
                  onClick={() => showToast("📩 Bukti dikirim ke WA (simulasi)")}
                  className="text-sky-300 text-[13px] font-semibold cursor-pointer"
                >
                  Kirim Bukti →
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={onClearHistory}
            className="w-full text-center text-zinc-500 hover:text-zinc-300 text-[13px] py-2 cursor-pointer"
          >
            Hapus Riwayat
          </button>
        </div>
      )}
    </div>
  );
}
