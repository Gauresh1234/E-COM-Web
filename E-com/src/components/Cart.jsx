import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateQty, removeFromCart, clearCart, createServerCart, fetchCarts } from "../features/cart/cartSlice";
import CartItem from "./CartItem";
import "../styles/cart.css";

export default function Cart() {
  const dispatch = useDispatch();
  const { items, totalAmount, totalQuantity, serverCarts, status } = useSelector((s) => s.cart);

  const handleSaveServer = () => {

    dispatch(createServerCart({ userId: 1, items }));
  };

  return (
    <div className="cart-page">
      <div className="cart-left">
        <h2>Your Cart</h2>
        {items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {items.map((it) => (
              <CartItem key={it.productId} item={it} />
            ))}
            <div className="cart-controls">
              <button className="btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
             
            </div>
          </>
        )}
      </div>

      <aside className="cart-right">
        <h3>Summary</h3>
        <p>Items: {totalQuantity}</p>
        <p>Total: ${totalAmount.toFixed(2)}</p>

        <hr />
        
      </aside>
    </div>
  );
}