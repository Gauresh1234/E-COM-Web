import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateQty, removeFromCart } from "../features/cart/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.cart);

  const handleIncrease = (productId, currentQty) => {
    dispatch(updateQty({ productId, qty: currentQty + 1 }));
  };

  const handleDecrease = (productId, currentQty) => {
    if (currentQty > 1) {
      dispatch(updateQty({ productId, qty: currentQty - 1 }));
    } else {
      dispatch(removeFromCart(productId));
    }
  };

  if (items.length === 0) {
    return <p style={{ padding: 20 }}>Your cart is empty.</p>;
  }

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "2px solid #ddd" }}>
            <th>Product</th>
            <th>Price</th>
            <th style={{ textAlign: "center" }}>Quantity</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.productId} style={{ borderBottom: "1px solid #eee" }}>
              <td style={{ padding: "8px 0" }}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: 50, height: 50, objectFit: "contain", marginRight: 8 }}
                />
                {item.title}
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td style={{ textAlign: "center" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <button className="btn" onClick={() => handleDecrease(item.productId, item.qty)}>-</button>
                  <span style={{ fontWeight: "bold" }}>{item.qty}</span>
                  <button className="btn" onClick={() => handleIncrease(item.productId, item.qty)}>+</button>
                </div>
              </td>
              <td>${(item.price * item.qty).toFixed(2)}</td>
              <td>
                <button
                  className="btn"
                  style={{ background: "red", color: "white" }}
                  onClick={() => dispatch(removeFromCart(item.productId))}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: 20 }}>Grand Total: ${total.toFixed(2)}</h3>
      <button className="btn" style={{ marginTop: 10 }}>Proceed to Checkout</button>
    </div>
  );
}
