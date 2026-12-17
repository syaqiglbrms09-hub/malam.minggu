export default function AkunGamePage({ goPage }) {
  return (
    <div className="pt-10 text-center max-w-[560px] mx-auto px-2">
      <p className="text-[44px]">👾</p>
      <h1 className="font-extrabold text-[27px] sm:text-[29px] mt-3">Akun Game Sultan - Segera Hadir!</h1>
      <p className="text-zinc-400 mt-2 text-[14px] font-medium">
        Lagi kita kurasi satu-satu biar 100% aman, no tipu-tipu, full garansi. Top up dulu aja sambil nunggu!
      </p>
      <button
        onClick={() => goPage("topup")}
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-[14px] cursor-pointer hover:opacity-90 transition"
      >
        Balik ke Top Up →
      </button>
    </div>
  );
}
