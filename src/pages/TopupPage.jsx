import { gamesList, gameRules, serversList, paymentMethods } from "../data/games";
import { formatRupiah, getDiscountBadge } from "../utils/format";

export default function TopupPage({
  selectedGame,
  openGame,
  backToList,
  server,
  setServer,
  userId,
  setUserId,
  zoneId,
  setZoneId,
  catFilter,
  setCatFilter,
  catsForGame,
  gameProducts,
  flashProducts,
  selectedProduct,
  setSelectedProduct,
  payment,
  setPayment,
  addedId,
  addToCart,
  onOpenCheckout,
}) {
  if (!selectedGame) {
    return (
      <div className="pt-5 sm:pt-7">
        <h1 className="font-extrabold text-[25px] sm:text-[27px]">Pilih Game-nya, Langsung Gas!</h1>
        <p className="text-zinc-400 text-[14px] mt-1 font-medium">
          Semua game ada, harga paling murah, masuk 1 menit.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 mt-5">
          {gamesList.map((g) => (
            <button
              key={g.name}
              onClick={() => openGame(g.name)}
              className="bg-[#0e1e28] border border-white/[0.08] rounded-[20px] p-3 sm:p-3.5 flex items-center gap-3.5 text-left hover:border-sky-300/50 active:scale-[0.98] transition cursor-pointer"
            >
              <div className="w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] rounded-[16px] overflow-hidden flex items-center justify-center shrink-0">
                <img src={g.img} alt={g.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-[15px] truncate">{g.name}</p>
                <p className="text-zinc-400 text-[12px] truncate">
                  {g.pub} • {g.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const selectedGameInfo = gamesList.find((g) => g.name === selectedGame);
  const rule = gameRules[selectedGame] || {
    needZone: false,
    labelId: "ID Game",
    labelZone: "Zone ID",
    phId: "Masukkan ID",
    phZone: "",
  };
  const isIdValid = userId.trim() !== "" && (!rule.needZone || zoneId.trim() !== "");

  return (
    <div className="pt-5 sm:pt-7">
      <button
        onClick={backToList}
        className="text-[34px] sm:text-[42px] leading-none font-black text-white hover:text-sky-300 active:scale-90 transition -ml-1 cursor-pointer"
      >
        ←
      </button>

      {/* Game Banner */}
      <div className="flex items-center gap-3 sm:gap-4 mt-3 bg-[#0e1e28] border border-white/[0.08] rounded-[22px] p-3.5 sm:p-4">
        <div className="w-[64px] h-[64px] sm:w-[80px] sm:h-[80px] shrink-0 rounded-[18px] overflow-hidden flex items-center justify-center">
          <img src={selectedGameInfo?.img} alt={selectedGame} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-extrabold text-[21px] sm:text-[25px] leading-tight truncate">{selectedGame}</h1>
          <p className="text-zinc-400 text-[12px] sm:text-[13px] mt-0.5 truncate">
            {selectedGameInfo?.pub} • {selectedGameInfo?.desc}
          </p>
          <p className="text-[11px] sm:text-[12px] mt-1.5">
            <span className="bg-emerald-400/15 text-emerald-300 px-2 py-1 rounded-full font-semibold">
              🟢 Server {server} Online
            </span>{" "}
            <span className="text-zinc-500 ml-1">Proses 1-5 menit • Garansi Masuk</span>
          </p>
        </div>
      </div>

      {/* Step 1: Account Input */}
      <div id="input-id-box" className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
        <div className="flex items-center gap-3 bg-[#2a3a45] px-4 py-3">
          <span className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-[14px]">
            1
          </span>
          <p className="font-bold text-[14px] sm:text-[16px]">Masukkan Data Akun</p>
        </div>

        <div className="p-4 flex flex-col sm:flex-row gap-3">
          <div className="sm:max-w-[260px] w-full">
            <label className="text-[13px] text-zinc-300 font-semibold">{rule.labelId}</label>
            <input
              value={userId}
              onChange={(e) => setUserId(e.target.value.replace(/[^0-9a-zA-Z#]/g, ""))}
              maxLength={selectedGame === "Valorant" || selectedGame === "Roblox" ? 20 : 10}
              inputMode="numeric"
              placeholder={rule.phId}
              className="w-full mt-1.5 bg-[#2a3a45] border border-white/10 rounded-xl px-3.5 py-3 outline-none placeholder:text-zinc-500 focus:border-sky-300 text-[14px] font-medium"
            />
          </div>

          {rule.needZone && (
            <div className="sm:max-w-[220px] w-full">
              <label className="text-[13px] text-zinc-300 font-semibold">{rule.labelZone}</label>
              <input
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value.slice(0, 10))}
                maxLength={10}
                placeholder={rule.phZone}
                className="w-full mt-1.5 bg-[#2a3a45] border border-white/10 rounded-xl px-3.5 py-3 outline-none placeholder:text-zinc-500 focus:border-sky-300 text-[14px] font-medium"
              />
            </div>
          )}
        </div>

        {!isIdValid ? (
          <p className="px-4 pb-3 text-[12px] text-amber-300 font-medium">
            ⚠️ {rule.needZone ? "Isi ID + Zone dulu!" : "Isi ID dulu!"}
          </p>
        ) : (
          <p className="px-4 pb-3 text-[12px] text-emerald-300 font-medium">
            ✓ {rule.labelId}: {userId} {rule.needZone ? `• ${rule.labelZone}: ${zoneId}` : ""}
          </p>
        )}

        <div className="px-4 pb-4 flex gap-2 flex-wrap">
          {serversList.map((s) => (
            <button
              key={s}
              onClick={() => setServer(s)}
              className={`px-3.5 py-2 rounded-full text-[12px] font-bold border cursor-pointer transition ${
                server === s
                  ? "bg-sky-400 text-black border-sky-400"
                  : "bg-white/[0.06] border-white/10 text-zinc-300 hover:border-white/30"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Flash Sale Section */}
      {flashProducts.length > 0 && (
        <div className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
          <div className="flex items-center gap-2 sm:gap-3 bg-[#2a3a45] px-4 py-3">
            <span className="text-[20px]">⚡</span>
            <p className="font-bold">FLASH SALE - WDP PALING MURAH!</p>
            <span className="text-[10px] sm:text-[11px] bg-red-500 px-2 py-0.5 rounded-full font-bold animate-pulse">
              Berakhir 23:59
            </span>
          </div>

          <div className="p-4 grid grid-cols-2 md:grid-cols-3 gap-3">
            {flashProducts.map((p) => {
              const isSel = selectedProduct?.id === p.id;
              const badge = getDiscountBadge(p.price, p.oldPrice);
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className={`relative text-left rounded-[16px] p-3 sm:p-3.5 border-2 transition cursor-pointer ${
                    isSel ? "border-orange-500 bg-orange-500/10" : "border-orange-400/40 bg-[#24333d]"
                  }`}
                >
                  {badge && (
                    <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full">
                      {badge} OFF
                    </span>
                  )}
                  <div className="flex items-center justify-between gap-2 mt-5">
                    <p className="font-bold text-[12px] sm:text-[13px] leading-snug min-w-0 flex-1">{p.item}</p>
                    <img src={p.img} alt={p.item} className="w-[44px] h-[44px] object-contain shrink-0" />
                  </div>
                  <p className="text-orange-400 font-black text-[15px] sm:text-[16px] mt-1">
                    {formatRupiah(p.price)}{" "}
                    <span className="text-[11px] text-emerald-300 font-bold">
                      Hemat {formatRupiah(p.oldPrice - p.price)}
                    </span>
                  </p>
                  <p className="text-zinc-500 line-through text-[11px] sm:text-[12px]">
                    {formatRupiah(p.oldPrice)}
                  </p>
                  <div className="w-full h-2 bg-black/40 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: "78%" }}
                    />
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-zinc-400 mt-1">
                    🔥 7.840 / 10.000 terjual - buruan!
                  </p>
                  {isSel && (
                    <span className="absolute -top-2 -left-1 bg-emerald-400 text-black text-[11px] font-bold px-2 py-0.5 rounded-full">
                      ✓ Dipilih
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: Nominal Selection */}
      <div className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
        <div className="flex items-center gap-3 bg-[#2a3a45] px-4 py-3">
          <span className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold">2</span>
          <p className="font-bold">Pilih Nominal - Makin Gede Makin Hemat!</p>
        </div>

        <div className="p-3 sm:p-4">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {catsForGame.map((c) => (
              <button
                key={c}
                onClick={() => setCatFilter(c)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-[13px] font-semibold border cursor-pointer transition ${
                  catFilter === c
                    ? "bg-white text-black border-white"
                    : "bg-white/[0.05] border-white/[0.09] text-zinc-300 hover:border-white/30"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-4">
            {gameProducts.map((p) => {
              const ok = p.server.includes(server);
              const isSel = selectedProduct?.id === p.id;
              const badge = getDiscountBadge(p.price, p.oldPrice);

              return (
                <div
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className={`relative flex flex-col h-full rounded-[18px] p-3 sm:p-4 border cursor-pointer transition ${
                    isSel
                      ? "bg-[#122a36] border-sky-300/60"
                      : "bg-[#0e1e28] border-white/[0.08] hover:border-sky-300/40"
                  }`}
                >
                  {badge && (
                    <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full">
                      {badge}
                    </span>
                  )}

                  <div className="flex items-center justify-between gap-2 mt-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] sm:text-[11px] tracking-wider text-zinc-500 font-semibold">
                        {p.cat.toUpperCase()}
                      </p>
                      <p className="font-bold text-[13px] sm:text-[14px] leading-snug mt-0.5">{p.item}</p>
                      <p className="text-[11px] text-zinc-500 mt-1">Server: {p.server.join(" • ")}</p>
                    </div>
                    <img src={p.img} alt={p.item} className="w-[44px] h-[44px] object-contain shrink-0" />
                  </div>

                  {p.tag && (
                    <span
                      className={`self-start mt-2 text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-full ${
                        p.tag === "FIRST" ? "bg-amber-300 text-black" : "bg-white/10 text-zinc-300"
                      }`}
                    >
                      {p.tag}
                    </span>
                  )}

                  <div className="mt-auto pt-3">
                    <p className="font-bold text-[14px] sm:text-[15px]">{formatRupiah(p.price)}</p>
                    <p className="text-zinc-500 line-through text-[11px]">
                      {formatRupiah(p.oldPrice)}{" "}
                      <span className="text-emerald-300 no-underline font-bold">
                        Hemat {formatRupiah(p.oldPrice - p.price)}
                      </span>
                    </p>

                    <div className="flex flex-col sm:flex-row gap-2 mt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (ok) addToCart(p);
                        }}
                        disabled={!ok}
                        className={`flex-1 py-2.5 rounded-full font-bold text-[11px] sm:text-[12px] cursor-pointer transition ${
                          !ok
                            ? "bg-white/[0.07] text-zinc-500 cursor-not-allowed"
                            : addedId === p.id
                            ? "bg-emerald-400 text-black"
                            : "bg-white text-black hover:bg-zinc-200"
                        }`}
                      >
                        {!ok ? `Gak ada di ${server}` : addedId === p.id ? "✓ Ditambah" : "+ Keranjang"}
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (ok) {
                            setSelectedProduct(p);
                            onOpenCheckout();
                          }
                        }}
                        disabled={!ok}
                        className={`flex-1 py-2.5 rounded-full font-bold text-[11px] sm:text-[12px] cursor-pointer transition ${
                          !ok
                            ? "bg-white/[0.07] text-zinc-500 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:opacity-90"
                        }`}
                      >
                        Beli Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Step 3: Payment */}
      {selectedProduct && (
        <div className="mt-4 sm:mt-5 bg-[#1a2630] rounded-[18px] overflow-hidden">
          <div className="flex items-center gap-3 bg-[#2a3a45] px-4 py-3">
            <span className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold">3</span>
            <p className="font-bold">Pembayaran - Bisa Semua!</p>
            <span className="text-[11px] bg-emerald-400/20 text-emerald-300 px-2 py-1 rounded-full">
              Tanpa Biaya Admin
            </span>
          </div>

          <div className="p-4">
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((pay) => (
                <button
                  key={pay}
                  onClick={() => setPayment(pay)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold border cursor-pointer transition ${
                    payment === pay
                      ? "bg-white text-black border-white"
                      : "bg-white/[0.05] border-white/10 text-zinc-300 hover:border-white/30"
                  }`}
                >
                  {pay}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-5 pt-4 border-t border-white/[0.08]">
              <p className="text-[14px] text-zinc-400 text-center sm:text-left">
                Total:{" "}
                <span className="text-white font-bold text-[20px]">
                  {formatRupiah(selectedProduct.price)}
                </span>{" "}
                • {selectedProduct.item} • Hemat{" "}
                {formatRupiah(selectedProduct.oldPrice - selectedProduct.price)}
              </p>
              <button
                onClick={onOpenCheckout}
                className="w-full sm:w-auto bg-blue-600 text-white px-7 py-3 rounded-full font-bold text-[14px] cursor-pointer hover:opacity-90 transition"
              >
                Checkout Sekarang →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
