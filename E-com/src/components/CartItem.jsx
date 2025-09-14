import React from "react";
import { useDispatch } from "react-redux";
import { updateQty, removeFromCart } from "../features/cart/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", padding: 8, borderBottom: "1px solid #eee" }}>
      <img src={item.image} style={{ width: 60, height: 60, objectFit: "contain" }} alt={item.title} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700 }}>{item.title}</div>
        <div>${item.price.toFixed(2)} each</div>
        <div style={{ marginTop: 6 }}>
          <label>
            Qty:
            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) => dispatch(updateQty({ productId: item.productId, qty: Number(e.target.value) }))}
              style={{ width: 60, marginLeft: 8 }}
            />
          </label>
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontWeight: 800 }}>${(item.price * item.qty).toFixed(2)}</div>
        <button className="btn" style={{ marginTop: 8 }} onClick={() => dispatch(removeFromCart(item.productId))}>
          Remove
        </button>
      </div>
    </div>
  );
}
