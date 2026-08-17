import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../store/slices/productSlice";
import cartReducer from "../store/slices/cartSlice";
import wishlistReducer from "../store/slices/wishlistSlice";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});
