import { formatRupiah } from "../utils/format";

export default function CartPage({
  cart,
  onRemoveItem,
  server,
  totalAmount,
  userId,
  setUserId,
  onOpenCheckout,
  goPage,
}) {
  return (
    <div className="pt-6 sm:pt-7 max-w-[760px]">
      <h1 className="font-extrabold text-[25px] sm:text-[27px]">Keranjang Kamu</h1>

      {cart.length === 0 ? (
        <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-8 mt-5 text-center">
          <p className="text-[36px]">🛒</p>
          <p className="text-zinc-400 mt-2 text-[14px] font-medium">
            Masih kosong. Pilih game dulu yuk, lagi banyak diskon!
          </p>
          <button
            onClick={() => goPage("dashboard")}
            className="mt-4 bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold text-[13px] cursor-pointer"
          >
            Pilih Game →
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {cart.map((p) => (
            <div
              key={p.id}
              className="bg-[#0e1e28] border border-white/[0.08] rounded-[18px] p-4 flex justify-between items-center gap-3"
            >
              <div className="flex gap-3 items-center min-w-0">
                <img src={p.img} alt={p.item} className="w-[44px] h-[44px] object-contain shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold text-[13px] sm:text-[14px] truncate">
                    {p.game} - {p.item}
                  </p>
                  <p className="text-zinc-400 text-[12px]">
                    Server {server} • {p.cat}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <p className="font-bold text-[13px] sm:text-[15px]">{formatRupiah(p.price)}</p>
                <button
                  onClick={() => onRemoveItem(p.id)}
                  className="text-zinc-500 hover:text-red-400 text-[20px] cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>
          ))}

          <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[18px] p-4">
            <div className="flex justify-between text-[14px] text-zinc-400">
              <span>Subtotal</span>
              <span className="text-white font-bold">{formatRupiah(totalAmount)}</span>
            </div>
            <div className="flex justify-between text-[14px] text-zinc-400 mt-1">
              <span>Biaya admin</span>
              <span className="text-emerald-300 font-bold">GRATIS</span>
            </div>
            <div className="flex justify-between mt-3 pt-3 border-t border-white/[0.08]">
              <span className="font-bold">Total</span>
              <span className="font-bold text-[18px]">{formatRupiah(totalAmount)}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <input
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="ID Game (wajib)"
                className="flex-1 bg-white/[0.07] border border-white/10 rounded-full px-4 py-3 text-[14px] outline-none placeholder:text-zinc-500"
              />
              <button
                onClick={onOpenCheckout}
                className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-[14px] whitespace-nowrap cursor-pointer"
              >
                Checkout →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
