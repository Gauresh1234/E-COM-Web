import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductById, clearCurrentProduct } from "../features/products/productSlice";
import { addToCart, updateQty } from "../features/cart/cartSlice";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct, status } = useSelector((s) => s.products);
 const cartItem = useSelector((s) =>
  s.cart.items.find((it) => it.productId === Number(id))
);


}
