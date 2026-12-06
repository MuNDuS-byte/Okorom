import { configureStore } from "@reduxjs/toolkit";
import { basketReducer, BASKET_STORAGE_KEY } from "../features/cart";

const store = configureStore({
  reducer: {
    basket: basketReducer,
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(store.getState().basket));
  } catch {
    // ignore storage errors
  }
});

export default store;
