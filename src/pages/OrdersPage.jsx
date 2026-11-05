import { useCart } from "../hooks/useCart.js";

function OrdersPage() {
  const { orders } = useCart();

  if (!orders || orders.length === 0) {
    return (
      <section className="card">
        <h2>My Orders</h2>
        <p className="muted">You haven't placed any orders yet.</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">My Orders</h2>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card" style={{ marginBottom: "1rem" }}>
            <h3>Order #{order.id.slice(-4)}</h3>
            <p className="muted">Date: {order.date}</p>
            <p>
              Name: {order.name} | Pick up at {order.pickupTime} (Mahallah{" "}
              {order.mahallah})
            </p>
            <p className="price">Total: RM {order.total.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default OrdersPage;
