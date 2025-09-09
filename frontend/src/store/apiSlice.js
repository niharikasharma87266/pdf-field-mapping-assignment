// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import { annotationApi } from "../services/annotationService";

export const store = configureStore({
  reducer: {
    [annotationApi.reducerPath]: annotationApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(annotationApi.middleware),
});
