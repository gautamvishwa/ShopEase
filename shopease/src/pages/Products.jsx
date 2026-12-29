import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";

function Products() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = [
    ...new Set(products.map((product) => product.category))
  ];

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return <h2 className="status-message">Loading Products...</h2>;
  }

  if (error) {
    return <h2 className="status-message">Error: {error}</h2>;
  }

  return (
    <div className="products-container">

      <h1>Our Products</h1>
      <p className="products-subtitle">
        Explore our latest collection
      </p>

      <div className="filter-section">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      <p className="result-count">
        Showing {filteredProducts.length} products
      </p>

      <div className="products-grid">

        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>

            <img
              src={product.thumbnail}
              alt={product.title}
            />

            <div className="product-info">

              <h3>{product.title}</h3>

              <p>{product.description}</p>

              <h3 className="product-price">
                ${product.price}
              </h3>

              <Link
                to={`/products/${product.id}`}
                className="view-details-btn"
              >
                 View Details
              </Link>

            </div>

          </div>
        ))}

      </div>

      {filteredProducts.length === 0 && (
        <h2 className="status-message">
          No products found!
        </h2>
      )}

    </div>
  );
}

export default Products;
