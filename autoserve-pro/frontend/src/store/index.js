import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import requestReducer from './slices/requestSlice';
import mechanicReducer from './slices/mechanicSlice';
import customerReducer from './slices/customerSlice';
import notificationReducer from './slices/notificationSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    requests: requestReducer,
    mechanics: mechanicReducer,
    customers: customerReducer,
    notifications: notificationReducer,
  },
});

export default store;
