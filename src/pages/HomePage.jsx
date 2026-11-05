import { Link } from "react-router";
import { useVendors } from "../hooks/useVendors.js";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <>
      <h2 className="section-title">Choose a vendor</h2>
      <div className="vendor-grid">
        {vendors.map((vendor) => (
          <Link
            key={vendor.id}
            to={`/vendor/${vendor.id}`}
            className="card vendor-card"
          >
            <div className="thumb" aria-hidden="true">
              {vendor.name.charAt(0)}
            </div>
            <div>
              <h3>{vendor.name}</h3>
              <p className="muted">{vendor.location}</p>
              <p className="muted">Open: {vendor.openHours}</p>
              <span className={vendor.isOpen ? "status open" : "status closed"}>
                {vendor.isOpen ? "Open now" : "Closed"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default HomePage;
