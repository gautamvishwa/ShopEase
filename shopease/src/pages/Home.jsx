
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { fetchProducts } from "../features/products/productsSlice";
import { addToCart } from "../features/cart/cartSlice";

function Home() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const featuredProducts = products.slice(0, 8);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    alert("Product added to cart successfully!");
  };

  return (
    <div className="home-page">
      <section className="home-hero">
        <h1>Welcome to ShopEase</h1>
        <p>Your Online Shopping Destination</p>
        <Link to="/products" className="shop-now-btn">
          Shop Now
        </Link>
      </section>

      <section className="home-products">
        <h2>Featured Products</h2>
        <p>Explore our latest products</p>

        {loading && <h3>Loading products...</h3>}
        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="home-products-grid">
            {featuredProducts.map((product) => (
              <div className="home-product-card" key={product.id}>
                <img src={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                <p>${product.price}</p>

                <Link
                  to={`/products/${product.id}`}
                  className="view-details-btn"
                >
                  View Details
                </Link>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="home-add-cart-btn"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}

        <Link to="/products" className="view-all-btn">
          View All Products →
        </Link>
      </section>
    </div>
  );
}

export default Home;
