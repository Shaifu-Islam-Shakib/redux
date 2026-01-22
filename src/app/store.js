import { configureStore } from '@reduxjs/toolkit';
import pkg from 'redux-logger';
const { logger } = pkg;
import { burgerReducer } from '../feature/burger/burgerSlice.js';
import { pizzaReducer,  } from '../feature/pizza/pizzaSlice.js';
const store = configureStore({
  reducer: {
    burger: burgerReducer,
    pizza: pizzaReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
});

export default store;