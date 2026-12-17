export default function HelpModal({ showHelp, onClose, goPage, goToIdHelp }) {
  if (!showHelp) return null;

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="mm-menu bg-[#0e1e28] border border-white/10 rounded-[24px] w-full max-w-[440px] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {showHelp === "cara-topup" && (
          <>
            <h3 className="font-extrabold text-[19px]">Cara Top Up - 3 Langkah Doang!</h3>
            <div className="mt-3 space-y-3 text-[14px] text-zinc-300 font-medium">
              <p>
                <b className="text-white">1. Pilih Game & Nominal</b>
                <br />
                Klik game-nya, pilih Diamond / UC / VP yang lu mau.
              </p>
              <p>
                <b className="text-white">2. Isi ID Game</b>
                <br />
                ID ada di profil game lu, bukan nickname. Cek 2x biar gak salah kirim.
              </p>
              <p>
                <b className="text-white">3. Bayar & Tunggu 1-5 Menit</b>
                <br />
                Bisa QRIS, DANA, OVO, GoPay. Diamond langsung masuk otomatis.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                goPage("topup");
              }}
              className="w-full mt-4 bg-blue-600 text-white py-3 rounded-full font-bold cursor-pointer"
            >
              Mulai Top Up →
            </button>
          </>
        )}

        {showHelp === "cek-id" && (
          <>
            <h3 className="font-extrabold text-[19px]">Cara Cek ID Game</h3>
            <div className="mt-3 space-y-2 text-[14px] text-zinc-300 font-medium">
              <p>
                <b className="text-white">Mobile Legends:</b> Profil → ID + Zone di bawah foto (contoh: 1234567890 (1234))
              </p>
              <p>
                <b className="text-white">Free Fire:</b> Profil → ID di bawah nickname
              </p>
              <p>
                <b className="text-white">PUBG:</b> Profil → ID angka panjang
              </p>
              <p>
                <b className="text-white">Valorant:</b> Riot ID + #tag (contoh: Nama#1234)
              </p>
              <p>
                <b className="text-white">Genshin / Honkai:</b> UID 9 angka di pojok kanan bawah
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                goToIdHelp();
              }}
              className="w-full mt-4 bg-white text-black py-3 rounded-full font-bold cursor-pointer"
            >
              Coba Isi ID Sekarang →
            </button>
          </>
        )}

        <button onClick={onClose} className="w-full mt-2 text-zinc-400 text-[13px] cursor-pointer">
          Tutup
        </button>
      </div>
    </div>
  );
}
