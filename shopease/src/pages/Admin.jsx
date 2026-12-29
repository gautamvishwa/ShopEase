
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  IndianRupee,
  ArrowRight
} from "lucide-react";

function Admin() {
  const products = useSelector(
    (state) => state.products.products || []
  );

  const orders = useSelector(
    (state) => state.orders.orders || []
  );

  const cartItems = useSelector(
    (state) => state.cart.items || []
  );

  const totalSales = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: <Package size={25} />
    },
    {
      title: "Total Orders",
      value: orders.length,
      icon: <ShoppingCart size={25} />
    },
    {
      title: "Total Sales",
      value: `₹${totalSales.toFixed(2)}`,
      icon: <IndianRupee size={25} />
    },
    {
      title: "Cart Items",
      value: cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
      icon: <LayoutDashboard size={25} />
    }
  ];

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <p>Welcome to ShopEase Admin Panel</p>

      <div className="admin-stats">
        {stats.map((stat, index) => (
          <div className="admin-card" key={index}>
            <div>{stat.icon}</div>
            <h3>{stat.title}</h3>
            <h2>{stat.value}</h2>
          </div>
        ))}
      </div>

      <div className="admin-actions">
        <h2>Quick Actions</h2>

        <Link to="/products">
          Manage Products <ArrowRight size={18} />
        </Link>

        <Link to="/orders">
          Manage Orders <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

export default Admin;
