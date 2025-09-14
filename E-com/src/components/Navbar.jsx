import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "../styles/navbar.css";

export default function Navbar() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">My Store</Link>
      </div>
      <div className="nav-right">
        <Link to="/cart" className="cart-link">Cart ({totalQuantity})</Link>
      </div>
    </nav>
  );
}
