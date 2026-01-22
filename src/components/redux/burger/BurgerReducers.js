import { ORDER_BURGER } from './BurgerTypes.js';
import { ORDER_PIZZA } from '../pizza/PizzaTypes.js'
const InitialState = {
  burgerBuns: 1000
};
const burgerReducer = (state = InitialState, action) => {
  switch (action.type) {
    case ORDER_BURGER:
      return {
        ...state,
        burgerBuns: state.burgerBuns - action.payload
      };
    case ORDER_PIZZA:
      console.log(action);
      return {
        ...state,
        burgerBuns: state.burgerBuns --
      };

    default:
      // default body
      return state;
  }
};
export default burgerReducer;