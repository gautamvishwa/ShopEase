
import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function OrderSuccess() {
  return (
    <div className="success-page">
      <div className="success-card">
        <CheckCircle size={75} color="#16a34a" />

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with ShopEase.
          Your order has been placed successfully.
        </p>

        <h3>Thank you for choosing ShopEase!</h3>

        <Link to="/products" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
