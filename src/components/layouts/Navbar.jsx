import { serversList } from "../../data/games";

export default function Navbar({ page, goPage, server, setServer, cartCount, menuOpen, setMenuOpen, search, setSearch }) {
  const menuItems = [
    { id: "dashboard", label: "Beranda" }, { id: "topup", label: "Top Up" },
    { id: "akun", label: "Akun Game" }, { id: "promo", label: "Promo" },
    { id: "riwayat", label: "Riwayat" }, { id: "cart", label: `Keranjang (${cartCount})` },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090d16]/70 backdrop-blur-xl shadow-lg shadow-black/10">
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="flex min-h-[58px] items-center gap-4">
          <button onClick={() => goPage("dashboard")} className="shrink-0 text-[20px] font-extrabold tracking-tight text-white sm:text-[22px]">malam<span className="text-blue-500">.</span><span className="text-blue-400">minggu</span></button>
          <div className="relative min-w-0 flex-1">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
            <input value={search ?? ""} onChange={(e) => setSearch?.(e.target.value)} placeholder="Cari game atau voucher" className="w-full rounded-lg border border-[#29364d] bg-[#111827] py-2.5 pl-9 pr-3 text-[13px] text-white outline-none placeholder:text-slate-500 focus:border-blue-500" />
          </div>
          <select value={server} onChange={(e) => setServer(e.target.value)} className="hidden rounded-lg border border-[#29364d] bg-[#111827] px-2.5 py-2.5 text-[12px] text-slate-200 outline-none sm:block">{serversList.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          <button onClick={() => goPage("cart")} className="hidden rounded-lg bg-blue-600 px-3.5 py-2.5 text-[12px] font-bold text-white transition hover:bg-blue-500 sm:block">Keranjang ({cartCount})</button>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu" className="flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-[5px] rounded-lg border border-[#29364d] bg-[#111827] sm:hidden"><span className="h-[2px] w-4 bg-white"/><span className="h-[2px] w-4 bg-white"/><span className="h-[2px] w-4 bg-white"/></button>
        </div>
        <nav className="hidden h-[43px] items-center gap-7 sm:flex">
          {menuItems.map((item) => <button key={item.id} onClick={() => goPage(item.id)} className={`h-full border-b-2 px-0.5 text-[12px] font-semibold transition ${page === item.id ? "border-blue-500 text-blue-400" : "border-transparent text-slate-300 hover:text-white"}`}>{item.label}</button>)}
        </nav>
        {menuOpen && <nav className="grid grid-cols-2 gap-2 pb-3 sm:hidden">{menuItems.map((item) => <button key={item.id} onClick={() => goPage(item.id)} className={`rounded-lg border px-3 py-2.5 text-left text-[13px] font-semibold ${page === item.id ? "border-blue-500 bg-blue-600 text-white" : "border-[#29364d] bg-[#111827] text-slate-300"}`}>{item.label}</button>)}<select value={server} onChange={(e) => setServer(e.target.value)} className="col-span-2 rounded-lg border border-[#29364d] bg-[#111827] px-3 py-2.5 text-[13px] text-slate-200">{serversList.map((s) => <option key={s} value={s}>{s}</option>)}</select></nav>}
      </div>
    </header>
  );
}
