import { useParams } from "react-router";
import { useVendors } from "../hooks/useVendors.js";
import { useCart } from "../hooks/useCart.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import MenuItemCard from "../components/MenuItemCard.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const { vendors, loading, error, reload } = useVendors();
  const { addToCart } = useCart();

  // Persists chosen max spice setting using useLocalStorage
  const [maxSpice, setMaxSpice] = useLocalStorage("campuseats-max-spice", 3);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const vendor = vendors.find((v) => v.id === id);

  if (!vendor) {
    return (
      <section className="card">
        <h2>Vendor not found</h2>
        <p className="muted">No vendor matches the ID: {id}</p>
      </section>
    );
  }

  // Filter items based on the maxSpice setting
  const filteredMenu = vendor.menu.filter((item) => {
    const itemSpice = item.spiceLevel || 0;
    return itemSpice <= maxSpice;
  });

  return (
    <>
      <div className="row" style={{ marginTop: "1rem" }}>
        <h2 className="section-title">Menu — {vendor.name}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <label
            htmlFor="spice-filter"
            style={{ fontWeight: 600, fontSize: "0.9rem" }}
          >
            Max Spice Level:
          </label>
          <select
            id="spice-filter"
            value={maxSpice}
            onChange={(e) => setMaxSpice(Number(e.target.value))}
            style={{ padding: "0.3rem", borderRadius: "6px" }}
          >
            <option value={3}>All Spice Levels (Any)</option>
            <option value={2}>Medium & Mild (≤ 🌶️🌶️)</option>
            <option value={1}>Mild Only (≤ 🌶️)</option>
            <option value={0}>Non-Spicy Only (No 🌶️)</option>
          </select>
        </div>
      </div>

      {filteredMenu.length === 0 ? (
        <p className="muted">No menu items match your spice level filter.</p>
      ) : (
        <div className="grid">
          {filteredMenu.map((item) => (
            <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      )}
    </>
  );
}

export default VendorPage;
