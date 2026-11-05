import { useParams } from "react";
import { useVendors } from "../hooks/useVendors.js";
import { useCart } from "../hooks/useCart.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function VendorPage() {
  const { id } = useParams();
  const { vendors, loading, error, reload } = useVendors();
  const { addToCart } = useCart();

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

  return (
    <>
      <h2 className="section-title">Menu — {vendor.name}</h2>
      <MenuList items={vendor.menu} onAdd={addToCart} />
    </>
  );
}

export default VendorPage;
