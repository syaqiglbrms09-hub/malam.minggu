export default function PromoPage({ goPage }) {
  return (
    <div className="pt-6 sm:pt-7">
      <h1 className="font-extrabold text-[25px] sm:text-[27px]">
        Promo Malam Minggu - Jangan Sampai Ketinggalan!
      </h1>
      <div className="grid md:grid-cols-2 gap-3.5 mt-5">
        <div className="bg-[#172b4d] text-white border border-[#2b4775] rounded-[22px] p-5 sm:p-6">
          <p className="font-extrabold text-[21px] sm:text-[23px] leading-tight">
            First Top Up
            <br />
            Diskon 50%!
          </p>
          <p className="text-zinc-400 text-[14px] mt-2 font-medium">
            Buat kamu yang baru pertama kali top up - paling murah se-Indonesia!
          </p>
          <button
            onClick={() => goPage("dashboard")}
            className="mt-5 bg-black text-white px-5 py-2.5 rounded-full font-bold text-[13px] cursor-pointer hover:bg-zinc-900 transition"
          >
            Klaim Sekarang →
          </button>
        </div>

        <div className="bg-[#0e1e28] border border-white/[0.08] rounded-[22px] p-5 sm:p-6">
          <p className="font-extrabold text-[21px] sm:text-[23px] leading-tight">
            Beli 2x WDP
            <br />
            Gratis 1x?!
          </p>
          <p className="text-zinc-400 text-[14px] mt-2 font-medium">
            Chat admin di WA buat klaim promo WDP paling gila ini.
          </p>
          <button
            onClick={() => goPage("topup")}
            className="mt-5 bg-white text-black px-5 py-2.5 rounded-full font-bold text-[13px] cursor-pointer hover:bg-zinc-200 transition"
          >
            Lihat WDP →
          </button>
        </div>
      </div>
    </div>
  );
}
