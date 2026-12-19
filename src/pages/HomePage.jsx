import { Link } from "react-router";
import { useVendors } from "../hooks/useVendors.js";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  if (!vendors || vendors.length === 0) {
    return <p className="muted">No vendors available.</p>;
  }

  return (
    <section>
      <h2 className="section-title">Choose a vendor</h2>
      <div className="vendor-grid">
        {vendors.map((v) => (
          <Link key={v.id} to={`/vendor/${v.id}`} className="card vendor-card">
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
    </section>
  );
}

export default HomePage;
