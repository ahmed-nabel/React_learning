import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 1. Create the async thunk
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    return await res.json();
  }
);

// 2. Initial state
const initialState = {
  products: [],
  loading: false,
  error: null,
};

// 3. Create slice
const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // you can add reducers like clearProducts, etc.
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productSlice.reducer;
