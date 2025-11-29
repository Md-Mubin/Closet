// store.js
import { configureStore } from '@reduxjs/toolkit';
import { authSlice } from './slices/authSlice';
import authApi from './services/authApi';
import mainApi from './services/mainApi';
import { cartSlice } from './slices/cartSlice';
import { buyNowSlice } from './slices/buyNowSlice';

export const store = configureStore({
	reducer: {
		auth: authSlice.reducer,
		cart: cartSlice.reducer,
		buyNow: buyNowSlice.reducer,
		[mainApi.reducerPath]: mainApi.reducer,
	},
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(mainApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
