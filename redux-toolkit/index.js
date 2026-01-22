import { configureStore } from '@reduxjs/toolkit';
import { pizzaAction, pizzaReducer } from './feature/pizza/pizzaSlice.js';
import { burgerAction, burgerReducer } from './feature/burger/burgerSlice.js';
import { carReducer, carAction } from './feature/car/carSlice.js';
import pkg from 'redux-logger';
const { logger } = pkg;
const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
    cars: carReducer
  },
  middleware: (getDefaultMiddleware) => {

    return getDefaultMiddleware().concat(logger);
  }
});



// store.dispatch(pizzaAction.pizza_order());
// store.dispatch(burgerAction.ORDER_BURGER());
// 

export default store;