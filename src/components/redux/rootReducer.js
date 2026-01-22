import {  combineReducers } from 'redux';

import pizzaReducer from './pizza/PizzaReducer.js';
import burgerReducer from './burger/BurgerReducers.js';
import carReducer from './car/CarReducer.js';
const rootReducer = combineReducers({
  pizza: pizzaReducer,
  burger: burgerReducer,
  car:carReducer
});
export default rootReducer;