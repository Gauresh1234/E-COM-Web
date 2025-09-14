// import React from "react";
// import { Link } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../features/cart/cartSlice";

// export default function ProductCard({ product }) {
//   const dispatch = useDispatch();

//   const handleAdd = () => {
//     dispatch(
//       addToCart({
//         productId: product.id,
//         title: product.title,
//         price: product.price,
//         image: product.image,
//         qty: 1,
//       })
//     );
//   };

//   return (
//     <div className="product-card">
//       <img src={product.image} alt={product.title} />
//       <div className="product-title">{product.title}</div>
//       <div>${product.price.toFixed(2)}</div>
//       <div style={{ display: "flex", gap: 8 }}>
//         <Link to={`/product/${product.id}`} className="btn">Details</Link>
//         <button className="btn" onClick={handleAdd}>Add</button>
//       </div>
//     </div>
//   );
// }

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductById, clearCurrentProduct } from "../features/products/productSlice";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct, status, error } = useSelector((s) => s.products);

  useEffect(() => {
    // load 
    dispatch(fetchProductById(id));

    // clear 
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  if (status === "loading") return <p>Loading product...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!currentProduct) return <p>No product found.</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{currentProduct.title}</h2>
      <img
        src={currentProduct.image}
        alt={currentProduct.title}
        style={{ width: 200, objectFit: "contain" }}
      />
      <p>{currentProduct.description}</p>
      <h3>${currentProduct.price.toFixed(2)}</h3>
    </div>
  );
}

