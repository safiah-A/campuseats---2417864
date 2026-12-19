import { useState } from "react";
import { Link, useParams } from "react-router";
import { useVendors } from "../hooks/useVendors.js";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import MenuItemCard from "../components/MenuItemCard.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const { vendors, loading, error, reload } = useVendors();
  const { addToCart } = useCart();
  const { user } = useAuth();

  // Guests default to 4 (Any) and don't persist to localStorage
  const [guestSpice, setGuestSpice] = useState(4);
  const [userSpice, setUserSpice] = useLocalStorage(
    user ? `ce-spice-${user.uid}` : "ce-spice-__guest__",
    4,
  );

  const maxSpice = user ? userSpice : guestSpice;
  const setMaxSpice = user ? setUserSpice : setGuestSpice;

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  // Find the selected vendor based on URL param
  const currentVendor = vendors.find((v) => v.id === id);

  if (!currentVendor) {
    return (
      <section className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor matches the ID: {id}</p>
      </section>
    );
  }

  // Filter items for the selected vendor
  const filteredMenu = currentVendor.menu.filter((item) => {
    const itemSpice = item.spiceLevel || 0;
    const selectedLevel = Number(maxSpice);
    if (selectedLevel === 4) return true;
    return itemSpice === selectedLevel;
  });

  return (
    <>
      {/* 1. TOP VENDOR SELECTOR ROW (Allows switching vendors easily) */}
      <h2 className="section-title">Choose a vendor</h2>
      <div className="vendor-grid">
        {vendors.map((v) => (
          <Link
            key={v.id}
            to={`/vendor/${v.id}`}
            className={`card vendor-card ${v.id === id ? "selected" : ""}`}
            style={
              v.id === id
                ? { outline: "2px solid #2e7d32", backgroundColor: "#f0fdf4" }
                : {}
            }
          >
            <div className="thumb" aria-hidden="true">
              {v.name.charAt(0)}
            </div>
            <div>
              <h3>{v.name}</h3>
              <p className="muted">{v.location}</p>
              <p className="muted">Open: {v.openHours}</p>
              <span className={v.isOpen ? "status open" : "status closed"}>
                {v.isOpen ? "Open now" : "Closed"}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* 2. MENU HEADER AND SPICE FILTER */}
      <section style={{ marginTop: "2.5rem" }}>
        <div
          className="row"
          style={{ alignItems: "center", marginBottom: "1rem" }}
        >
          <h2 className="section-title">Menu — {currentVendor.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <label
              htmlFor="spice-filter"
              style={{ fontWeight: 600, fontSize: "0.9rem" }}
            >
              Filter by Spice:
            </label>
            <select
              id="spice-filter"
              value={maxSpice}
              onChange={(e) => setMaxSpice(Number(e.target.value))}
              style={{ padding: "0.3rem", borderRadius: "6px" }}
            >
              <option value={4}>All Spice Levels (Any)</option>
              <option value={3}>Very Spicy (🌶️🌶️🌶️)</option>
              <option value={2}>Medium Spicy (🌶️🌶️)</option>
              <option value={1}>Low Spicy (🌶️)</option>
              <option value={0}>Non-Spicy Only (No 🌶️)</option>
            </select>
          </div>
        </div>

        {/* 3. MENU ITEMS GRID */}
        {filteredMenu.length === 0 ? (
          <p className="muted">
            No menu items match your selected spice level filter.
          </p>
        ) : (
          <div className="grid">
            {filteredMenu.map((item) => (
              <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default VendorPage;
