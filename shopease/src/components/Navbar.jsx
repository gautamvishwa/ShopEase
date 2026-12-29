
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  ShoppingBag,
  LogIn,
  UserPlus,
  LogOut,
  Package
} from "lucide-react";

function Navbar() {
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isLoggedIn = localStorage.getItem("loggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <ShoppingBag size={25} />
        ShopEase
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>

        <Link to="/orders">
          <Package size={17} /> Orders
        </Link>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={18} />
          Cart ({cartCount})
        </Link>

        {isLoggedIn ? (
          <button onClick={handleLogout} className="nav-auth-btn">
            <LogOut size={17} /> Logout
          </button>
        ) : (
          <>
            <Link to="/login">
              <LogIn size={17} /> Login
            </Link>

            <Link to="/register">
              <UserPlus size={17} /> Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
