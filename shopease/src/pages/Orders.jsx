
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Orders() {
  const orders = useSelector((state) => state.orders.orders);

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <h1>My Orders</h1>
        <div className="empty-orders">
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet.</p>
          <Link to="/products">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <p className="orders-subtitle">Your shopping order history</p>

      {orders.map((order) => (
        <div className="order-card" key={order.id}>
          <div className="order-header">
            <div>
              <h3>Order #{order.id}</h3>
              <p>Order Date: {order.date}</p>
            </div>

            <span className="order-status">{order.status}</span>
          </div>

          <div className="order-products">
            {order.items.map((item) => (
              <div className="order-product" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />

                <div>
                  <h4>{item.title}</h4>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: ${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-footer">
            <div>
              <strong>Customer:</strong> {order.customer.name}
            </div>

            <h3>Total: ${order.total.toFixed(2)}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
