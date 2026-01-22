import { ORDER_PIZZA } from './PizzaTypes.js'

const InitialState = {
  pizzaBase: 1000
};

const pizzaReducer = (state = InitialState, action) => {
  switch (action.type) {
    case ORDER_PIZZA:
      return { ...state, pizzaBase: state.pizzaBase - 1 };
    default:
      return state;
  }
};
export default pizzaReducer;