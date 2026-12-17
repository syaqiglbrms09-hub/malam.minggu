import { formatRupiah, getDiscountBadge } from "../../utils/format";

export default function FirstTopupCard({ product, addedId, onAddToCart }) {
  const badge = getDiscountBadge(product.price, product.oldPrice);

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#26364f] p-3 transition duration-200 hover:-translate-y-0.5 hover:border-blue-500 sm:p-4">
      {badge && (
        <span className="absolute left-2 top-2 z-10 rounded-md bg-red-500 px-2 py-1 text-[10px] font-bold text-white">
          {badge}
        </span>
      )}

      <div className="mt-5 flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] text-slate-400">
            {product.game}
          </p>

          <p className="mt-0.5 text-[13px] font-bold leading-snug text-slate-100 sm:text-[15px]">
            {product.item}
          </p>
        </div>

        <img
          src={product.img}
          alt={product.item}
          className="h-[44px] w-[44px] shrink-0 object-contain"
        />
      </div>

      <div className="mt-3">
        <span className="rounded-md bg-blue-600/20 px-2 py-1 text-[10px] font-bold text-blue-400">
          FIRST TOP UP
        </span>
      </div>

      <div className="mt-auto pt-4">
        <p className="text-[15px] font-extrabold text-blue-400 sm:text-[17px]">
          {formatRupiah(product.price)}
        </p>

        <p className="text-[11px] text-slate-500 line-through">
          {formatRupiah(product.oldPrice)}
        </p>

        <button
          onClick={() => onAddToCart(product)}
          className={`mt-3 w-full rounded-lg py-2.5 text-[12px] font-bold transition duration-200 active:scale-95 sm:text-[13px] ${
            addedId === product.id
              ? "border border-blue-500 bg-blue-600/15 text-blue-400"
              : "bg-blue-600 text-white hover:bg-blue-500"
          }`}
        >
          {addedId === product.id ? "✓ Ditambahkan" : "Ambil Harga First"}
        </button>
      </div>
    </div>
  );
}
