
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";
import ordersReducer from "../features/orders/ordersSlice";

const storage = {
  getItem: (key) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key, value) =>
    Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key) =>
    Promise.resolve(localStorage.removeItem(key)),
};

const cartConfig = {
  key: "cart",
  storage,
  whitelist: ["items"],
};

const ordersConfig = {
  key: "orders",
  storage,
  whitelist: ["orders"],
};

const persistedCartReducer = persistReducer(
  cartConfig,
  cartReducer
);

const persistedOrdersReducer = persistReducer(
  ordersConfig,
  ordersReducer
);

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: persistedCartReducer,
    orders: persistedOrdersReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/PAUSE",
          "persist/FLUSH",
          "persist/PURGE",
          "persist/REGISTER",
        ],
      },
    }),
});

export const persistor = persistStore(store);
