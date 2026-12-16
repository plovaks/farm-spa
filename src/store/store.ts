import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./productsApi";
import cartReducer from "./cartSlice"
import type { CartItem } from "../../types";


function loadCartFromStorage(): CartItem[] {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return[];
  }
}

export const store = configureStore({
  reducer: {
    [productApi.reducerPath]: productApi.reducer,
    cart:cartReducer
  },

  preloadedState: {
    cart: loadCartFromStorage()
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});

store.subscribe(() => {
  try {
    const currentCart = store.getState().cart;
    localStorage.setItem('cart', JSON.stringify(currentCart))
    
  } catch {
    
  }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
