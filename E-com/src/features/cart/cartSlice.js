import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axiosConfig";


export const createServerCart = createAsyncThunk(
  "cart/createServerCart",
  async ({ userId = 1, items }) => {
    
    const products = items.map((it) => ({ productId: it.productId, quantity: it.qty }));
    const payload = { userId, date: new Date().toISOString(), products };
    const { data } = await api.post("/carts", payload); // POST /carts
    return data;
  }
);


export const fetchCarts = createAsyncThunk("cart/fetchCarts", async () => {
  const { data } = await api.get("/carts"); 
  return data;
});

const initialState = {
  items: [], 
  totalQuantity: 0,
  totalAmount: 0,
  serverCarts: [],
  status: "idle",
  error: null,
  lastSavedServerCart: null,
};

const recalc = (state) => {
  state.totalQuantity = state.items.reduce((s, i) => s + i.qty, 0);
  state.totalAmount = state.items.reduce((s, i) => s + i.qty * i.price, 0);
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      const existing = state.items.find((it) => it.productId === p.productId);
      if (existing) {
        existing.qty += p.qty ?? 1;
      } else {
        state.items.push({
          productId: p.productId,
          title: p.title,
          price: p.price,
          image: p.image,
          qty: p.qty ?? 1,
        });
      }
      recalc(state);
    },
    updateQty(state, action) {
      const { productId, qty } = action.payload;
      const item = state.items.find((it) => it.productId === productId);
      if (item) {
        item.qty = Math.max(1, qty);
      }
      recalc(state);
    },
    removeFromCart(state, action) {
      const productId = action.payload;
      state.items = state.items.filter((it) => it.productId !== productId);
      recalc(state);
    },
    clearCart(state) {
      state.items = [];
      state.totalAmount = 0;
      state.totalQuantity = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCarts.pending, (s) => {
        s.status = "loading";
      })
      .addCase(fetchCarts.fulfilled, (s, action) => {
        s.status = "succeeded";
        s.serverCarts = action.payload;
      })
      .addCase(fetchCarts.rejected, (s, action) => {
        s.status = "failed";
        s.error = action.error.message;
      })
      .addCase(createServerCart.fulfilled, (s, action) => {
        s.lastSavedServerCart = action.payload;
      });
  },
});



export const { addToCart, updateQty, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

