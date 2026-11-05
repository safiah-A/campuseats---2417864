import { NavLink } from "react-router";
import { useCart } from "../hooks/useCart.js";

function Header() {
  const { count } = useCart();

  return (
    <header className="header">
      <NavLink to="/" className="logo-link">
        <h1 className="logo">CampusEats</h1>
      </NavLink>
      <nav className="nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Vendors
        </NavLink>
        <NavLink
          to="/orders"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          My Orders
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Cart <span className="badge">{count}</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
