import React from "react";
import products from "../data";
import ProductCard from "./ProductCard";

const ProductList = () => {
  return (
    <div className="container">
      <h1 className="title">Shop Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
