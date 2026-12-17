import { formatRupiah } from "../../utils/format";

export default function CheckoutModal({
  show,
  onClose,
  payStep,
  setPayStep,
  selectedProduct,
  cartCount,
  totalAmount,
  userId,
  zoneId,
  server,
  payment,
  onConfirm,
}) {
  if (!show) return null;

  const finalPrice = selectedProduct ? selectedProduct.price : totalAmount;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#0e1e28] border border-white/10 rounded-t-[24px] sm:rounded-[24px] w-full max-w-[480px] p-5 sm:p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {payStep === "detail" && (
          <>
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-[18px] sm:text-[19px]">Konfirmasi Pesanan</h3>
              <button onClick={onClose} className="text-zinc-400 text-[24px] leading-none cursor-pointer">
                ×
              </button>
            </div>

            <div className="mt-4 space-y-2 text-[14px]">
              <div className="flex justify-between gap-3">
                <span className="text-zinc-400">Game</span>
                <span className="font-semibold text-right">{selectedProduct?.game || "Keranjang"}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-zinc-400">Item</span>
                <span className="font-semibold text-right">
                  {selectedProduct ? selectedProduct.item : `${cartCount} item`}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-zinc-400">ID</span>
                <span className="font-semibold">
                  {userId || "-"}
                  {zoneId ? ` (${zoneId})` : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Server</span>
                <span className="font-semibold">{server}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Bayar via</span>
                <span className="font-semibold">{payment}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/10">
                <span className="font-bold">Total</span>
                <span className="font-bold text-[18px] text-emerald-300">{formatRupiah(finalPrice)}</span>
              </div>
            </div>

            <button
              onClick={onConfirm}
              className="w-full mt-5 bg-blue-600 text-white py-3.5 rounded-full font-bold text-[14px] cursor-pointer hover:opacity-90 transition"
            >
              Lanjut ke Pembayaran →
            </button>
          </>
        )}

        {payStep === "qris" && (
          <div className="text-center">
            <h3 className="font-bold text-[19px]">Bayar via {payment}</h3>
            <p className="text-zinc-400 text-[13px] mt-1">Scan QR ini dari aplikasi {payment} kamu</p>

            <div className="bg-white rounded-[20px] p-4 w-[220px] mx-auto mt-4">
              <div className="w-full aspect-square bg-[repeating-linear-gradient(45deg,#000_0_4px,transparent_4px_8px)] rounded-xl flex items-center justify-center">
                <div className="bg-white p-3 rounded-xl text-center">
                  <p className="text-black font-black text-[22px] leading-none">QRIS</p>
                  <p className="text-black text-[11px] font-bold mt-1">malam.minggu</p>
                  <p className="text-black text-[12px] font-bold">{formatRupiah(finalPrice)}</p>
                </div>
              </div>
            </div>

            <button
              onClick={onConfirm}
              className="w-full mt-4 bg-blue-600 text-white py-3.5 rounded-full font-bold text-[14px] cursor-pointer"
            >
              Saya Sudah Bayar →
            </button>
            <button
              onClick={() => setPayStep("detail")}
              className="w-full mt-2 text-zinc-400 text-[13px] cursor-pointer"
            >
              ← Balik
            </button>
          </div>
        )}

        {payStep === "success" && (
          <div className="text-center py-4">
            <p className="text-[56px]">✅</p>
            <h3 className="font-bold text-[22px] mt-2">Pembayaran Berhasil!</h3>
            <p className="text-zinc-400 text-[14px] mt-1">
              Diamond lagi diproses, biasanya masuk 1-5 menit. Cek game kamu!
            </p>
            <button
              onClick={onConfirm}
              className="w-full mt-5 bg-blue-600 text-white py-3.5 rounded-full font-bold text-[14px] cursor-pointer"
            >
              Lihat Riwayat →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
