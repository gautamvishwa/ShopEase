
import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const handleAddToCart = () => {
  dispatch(addToCart(product));
  alert("Item added to cart successfully!");
};

  if (loading) {
    return <h2 className="status-message">Loading Product...</h2>;
  }

  if (error) {
    return <h2 className="status-message">Error: {error}</h2>;
  }

  if (!product) {
    return (
      <div className="status-message">
        <h2>Product Not Found!</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details">

      <div className="details-image">
        <img src={product.thumbnail} alt={product.title} />
      </div>

      <div className="details-info">

        <h1>{product.title}</h1>

        <p>Category: {product.category}</p>

        <h2 className="product-price">
          ${product.price}
        </h2>

        <p className="details-description">
          {product.description}
        </p>

        <p>Rating: ⭐ {product.rating}</p>

        <p>Brand: {product.brand || "Not specified"}</p>

        <p>Stock: {product.stock}</p>

        <button
          className="add-cart-btn"
           onClick={handleAddToCart}
        >
          Add to Cart
        </button>

        <br /><br />

        <Link to="/products">
          ← Back to Products
        </Link>

      </div>

    </div>
  );
}

export default ProductDetails;
