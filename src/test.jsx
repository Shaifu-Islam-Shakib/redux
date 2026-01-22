const Test = () => {
  return(
    <h1>Hello world</h1>
    )
};
export default Test;


import {Provider} from 'react-redux';
import ConnectedPizzaBox from './components/PizzaBox.jsx';


import { orderPizza } from './redux/index.js';
import { connect } from 'react-redux';
const PizzaBox = (props) => {
  console.log(props);
  return (
    <div>
      <h2>Number of Pizza Base available: 1000</h2>
      <button className="bg-amber-400 p-1.5 mt-1.5 ml-10 rounded-2xl">Order Pizza</button>
    </div>
  );

};

const mapStateToProps = (state) => {
  return {
    pizzaBase: state.pizzaBase
  }
};
const mapDispatchToProps = (dispatch) => {
  return {
    orderPizzas: () => dispatch(orderPizza())
  }
};
const ConnectedPizzaBox = connect(mapStateToProps, mapDispatchToProps)(PizzaBox);

export default ConnectedPizzaBox;
