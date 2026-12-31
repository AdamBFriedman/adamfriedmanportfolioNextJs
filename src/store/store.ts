import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import darkModeReducer from "./darkMode/darkModeSlice";
import mobileMenuReducer from "./mobileMenu/mobileMenuSlice";

const rootReducer = combineReducers({
  isDarkMode: darkModeReducer,
  isMobileMenuOpen: mobileMenuReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;

setupListeners(store.dispatch);

export default store;
