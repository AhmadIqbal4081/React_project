import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          <h2>{product.name}</h2>
          <p className="price">${product.price}</p>
          <p>{product.description}</p>
          <Link to="/" className="btn">Back to Shop</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
