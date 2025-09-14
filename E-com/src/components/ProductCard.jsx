import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQty, removeFromCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItem = useSelector((s) =>
    s.cart.items.find((it) => it.productId === product.id)
  );

  const handleAdd = () => {
    dispatch(
      addToCart({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    );
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <div className="product-title">{product.title}</div>
      <div>${product.price.toFixed(2)}</div>

      {!cartItem ? (
        <div style={{ display: "flex", gap: 8 }}>
          <Link to={`/product/${product.id}`} className="btn">
            Details
          </Link>
          <button className="btn" onClick={handleAdd}>
            Add
          </button>
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            className="btn"
            onClick={() =>
              dispatch(updateQty({ productId: product.id, qty: cartItem.qty - 1 }))
            }
          >
            -
          </button>
          <span>{cartItem.qty}</span>
          <button
            className="btn"
            onClick={() =>
              dispatch(updateQty({ productId: product.id, qty: cartItem.qty + 1 }))
            }
          >
            +
          </button>
        </div>
      )}
    </div>
  );
  {!cartItem ? (
  <div style={{ display: "flex", gap: 8 }}>
    <Link to={`/product/${product.id}`} className="btn">
      Details
    </Link>
    <button className="btn" onClick={handleAdd}>
      Add
    </button>
  </div>
) : (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <button
      className="btn"
      onClick={() =>
        dispatch(updateQty({ productId: product.id, qty: cartItem.qty - 1 }))
      }
    >
      -
    </button>
    <span>{cartItem.qty}</span>
    <button
      className="btn"
      onClick={() =>
        dispatch(updateQty({ productId: product.id, qty: cartItem.qty + 1 }))
      }
    >
      +
    </button>
  </div>
)}

}


