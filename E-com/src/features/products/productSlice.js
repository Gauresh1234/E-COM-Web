import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axiosConfig";

export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const { data } = await api.get("/products"); 
  return data;
});


export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id) => {
    const { data } = await api.get(`/products/${id}`); 
    return data;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle",
    error: null,
    currentProduct: null,
  },
  reducers: {
    clearCurrentProduct(state) {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => {
        s.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (s, action) => {
        s.status = "succeeded";
        s.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (s, action) => {
        s.status = "failed";
        s.error = action.error.message;
      })
      .addCase(fetchProductById.pending, (s) => {
        s.status = "loading";
      })
      .addCase(fetchProductById.fulfilled, (s, action) => {
        s.status = "succeeded";
        s.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (s, action) => {
        s.status = "failed";
        s.error = action.error.message;
      });
  },
});

export const { clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
