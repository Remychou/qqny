import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productReducer from './productSlice';
import chatReducer from './chatSlice';
import orderReducer from './orderSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    chat: chatReducer,
    order: orderReducer,
  },
});

export default store;
