import { ORDER_BURGER} from './BurgerTypes.js';
const orderBurger = (num) => {
  return {
    type:ORDER_BURGER,
    payload:num
  };
};
export {orderBurger};