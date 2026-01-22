import { useSelector, useDispatch } from 'react-redux';
import { orderPizza } from './redux/index.js';
const HookContainer = () => {
  console.log(useSelector((state) => state));
  const pizzaBase = useSelector((state) => state.pizza.pizzaBase);
  const dispatch = useDispatch();
  return (
    <div>
      <h2 className="text-center ">Number of Pizza Base available: {pizzaBase}</h2>
      <button onClick={() => dispatch(orderPizza())} className="bg-amber-400 p-1.5 mt-1.5 ml-10 rounded-2xl">Order Pizza</button>
    </div>
  );

};
export default HookContainer;