import { useState, useMemo, useEffect } from "react";
import { gameRules } from "./data/games";
import { products } from "./data/produts";

import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import Toast from "./components/common/Toast";
import CheckoutModal from "./components/modals/CheckoutModal";
import HelpModal from "./components/modals/HelpModal";

import DashboardPage from "./pages/DashboardPage";
import TopupPage from "./pages/TopupPage";
import AkunGamePage from "./pages/AkunGamePage";
import PromoPage from "./pages/PromoPage";
import RiwayatPage from "./pages/RiwayatPage";
import CartPage from "./pages/CartPage";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedGame, setSelectedGame] = useState(null);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("Semua");
  const [server, setServer] = useState("Indo");
  const [userId, setUserId] = useState("");
  const [zoneId, setZoneId] = useState("");
  const [payment, setPayment] = useState("QRIS");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [payStep, setPayStep] = useState("detail");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(null);
  const [addedId, setAddedId] = useState(null);

  const [cart, setCart] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem("mm-cart") || "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem("mm-history") || "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("mm-cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("mm-history", JSON.stringify(history));
    } catch {}
  }, [history]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const addToCart = (p) => {
    setCart((prev) => {
      if (prev.some((x) => x.id === p.id)) {
        showToast("⚠️ Udah di keranjang!");
        return prev;
      }
      return [...prev, p];
    });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 900);
    showToast(`✓ ${p.item} ditambah`);
  };

  const openGame = (name) => {
    setSelectedGame(name);
    setSelectedProduct(null);
    setCatFilter("Semua");
    setPage("topup");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPage = (id) => {
    setPage(id);
    setMenuOpen(false);
    if (id !== "topup") {
      setSelectedGame(null);
      setSelectedProduct(null);
      setCatFilter("Semua");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToList = () => {
    setSelectedGame(null);
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToIdHelp = () => {
    setPage("topup");
    setSelectedGame("Mobile Legends");
    setSelectedProduct(null);
    setMenuOpen(false);
    setShowHelp("cek-id");
    setTimeout(() => {
      const el = document.getElementById("input-id-box");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const firstDiamond = useMemo(
    () =>
      products.filter(
        (p) =>
          p.tag === "FIRST" &&
          ["Diamond", "UC", "VP", "Genesis", "Oneiric", "Token", "Robux"].includes(p.cat)
      ),
    []
  );

  const firstPass = useMemo(
    () =>
      products.filter(
        (p) =>
          p.tag === "FIRST" &&
          ["WDP", "Battle Pass", "Membership", "Blessing", "Pass"].includes(p.cat)
      ),
    []
  );

  const gameProducts = useMemo(() => {
    if (!selectedGame) return [];
    return products.filter(
      (p) => p.game === selectedGame && (catFilter === "Semua" || p.cat === catFilter)
    );
  }, [selectedGame, catFilter]);

  const catsForGame = useMemo(() => {
    if (!selectedGame) return ["Semua"];
    return ["Semua", ...new Set(products.filter((p) => p.game === selectedGame).map((p) => p.cat))];
  }, [selectedGame]);

  const totalAmount = cart.reduce((s, p) => s + (p?.price || 0), 0);
  const flashProducts = gameProducts.filter((p) => p.cat === "WDP");
  const rule = gameRules[selectedGame] || {
    needZone: false,
    labelId: "ID Game",
    labelZone: "Zone ID",
    phId: "Masukkan ID",
    phZone: "",
  };
  const isIdValid = userId.trim() !== "" && (!rule.needZone || zoneId.trim() !== "");

  const handleConfirmCheckout = () => {
    if (!isIdValid) {
      showToast(rule.needZone ? "⚠️ Isi ID + Zone dulu!" : "⚠️ Isi ID dulu!");
      return;
    }
    if (payStep === "detail") {
      setPayStep("qris");
      return;
    }
    if (payStep === "qris") {
      setPayStep("success");
      return;
    }
    if (payStep === "success") {
      const newOrder = {
        id: "MM-" + Math.floor(Math.random() * 90000 + 10000),
        game: selectedProduct?.game || "Keranjang",
        item: selectedProduct ? selectedProduct.item : `${cart.length} item`,
        price: selectedProduct ? selectedProduct.price : totalAmount,
        userId,
        zoneId,
        server,
        payment,
        date: new Date().toLocaleString("id-ID"),
        status: "Sukses",
      };
      setHistory((prev) => [newOrder, ...prev]);
      setShowCheckout(false);
      setSelectedProduct(null);
      setCart([]);
      setPayStep("detail");
      showToast("✅ Pesanan Sukses! Cek di Riwayat");
      goPage("riwayat");
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-white">
      <Navbar
        page={page}
        goPage={goPage}
        server={server}
        setServer={setServer}
        cartCount={cart.length}
        search={search}
        setSearch={setSearch}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main className="max-w-[1240px] mx-auto px-4 pb-28">
        {page === "dashboard" && (
          <DashboardPage
            search={search}
            setSearch={setSearch}
            openGame={openGame}
            firstDiamond={firstDiamond}
            firstPass={firstPass}
            addedId={addedId}
            addToCart={addToCart}
          />
        )}

        {page === "topup" && (
          <TopupPage
            selectedGame={selectedGame}
            openGame={openGame}
            backToList={backToList}
            server={server}
            setServer={setServer}
            userId={userId}
            setUserId={setUserId}
            zoneId={zoneId}
            setZoneId={setZoneId}
            catFilter={catFilter}
            setCatFilter={setCatFilter}
            catsForGame={catsForGame}
            gameProducts={gameProducts}
            flashProducts={flashProducts}
            selectedProduct={selectedProduct}
            setSelectedProduct={setSelectedProduct}
            payment={payment}
            setPayment={setPayment}
            addedId={addedId}
            addToCart={addToCart}
            onOpenCheckout={() => {
              setShowCheckout(true);
              setPayStep("detail");
            }}
          />
        )}

        {page === "akun" && <AkunGamePage goPage={goPage} />}
        {page === "promo" && <PromoPage goPage={goPage} />}

        {page === "riwayat" && (
          <RiwayatPage
            history={history}
            onClearHistory={() => {
              setHistory([]);
              showToast("Riwayat dihapus");
            }}
            goPage={goPage}
            showToast={showToast}
          />
        )}

        {page === "cart" && (
          <CartPage
            cart={cart}
            onRemoveItem={(id) => setCart(cart.filter((x) => x.id !== id))}
            server={server}
            totalAmount={totalAmount}
            userId={userId}
            setUserId={setUserId}
            onOpenCheckout={() => {
              setShowCheckout(true);
              setPayStep("detail");
            }}
            goPage={goPage}
          />
        )}
      </main>

      <CheckoutModal
        show={showCheckout}
        onClose={() => {
          setShowCheckout(false);
          setPayStep("detail");
        }}
        payStep={payStep}
        setPayStep={setPayStep}
        selectedProduct={selectedProduct}
        cartCount={cart.length}
        totalAmount={totalAmount}
        userId={userId}
        zoneId={zoneId}
        server={server}
        payment={payment}
        onConfirm={handleConfirmCheckout}
      />

      <HelpModal
        showHelp={showHelp}
        onClose={() => setShowHelp(null)}
        goPage={goPage}
        goToIdHelp={goToIdHelp}
      />

      <Toast message={toast} />

      <Footer
        server={server}
        openGame={openGame}
        goPage={goPage}
        setShowHelp={setShowHelp}
        goToIdHelp={goToIdHelp}
      />
    </div>
  );
}
