import { configureStore } from '@reduxjs/toolkit';
import taskReducer from './redux/slices/taskslice';
import { persistStore, persistReducer } from "redux-persist";

import storage from "redux-persist/es/storage";

console.log('storage >>',storage);

const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, taskReducer);

export const store = configureStore({
  reducer: {
    counter: persistedReducer, // Links your slice reducer to the global state object
  },
});
export const persistor = persistStore(store);