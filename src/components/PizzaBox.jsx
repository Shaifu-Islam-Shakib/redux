import { orderPizza } from './redux/index.js';
import { connect } from 'react-redux';
const PizzaBox = ({ pizzaBase, orderPizzas }) => {

  return (
    <div className="p-10 m-10 bg-gray-400 text-white flex justify-center items-center flex-col gap-1.5">
      <h2 className="text-center ">Number of Pizza Base available: <span className="font-black">{pizzaBase}</span></h2>
      <button onClick={() => orderPizzas()} className="bg-amber-400 p-1.5 rounded">Order Pizza</button>
    </div>
  );

};

const mapStateToProps = (state) => {
  return {
    pizzaBase: state.pizza.pizzaBase
  }
};
const mapDispatchToProps = (dispatch) => {
  return {
    orderPizzas: () => dispatch(orderPizza())
  }
};
const ConnectedPizzaBox = connect(mapStateToProps, mapDispatchToProps)(PizzaBox);

export default ConnectedPizzaBox;
