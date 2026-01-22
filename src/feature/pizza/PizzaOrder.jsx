import React from 'react';
// import { connect } from 'react-redux';
// import { pizza_order as pizzaOrder } from './pizzaSlice.js'
const PizzaOrder = () => {

  return (
    <div>
      <h1>Burger Buns Available: 100</h1>
      <button className="bg-amber-300 p-1.5 rounded mt-1.5" onClick={()=>console.log('worked')}>Order Pizza</button>
    </div >
  )
};
/*const mapStateToProps = (state) => {
  console.log(state);
  return { pizzaBase: state.pizza }
}
const mapDispatchToProps = (dispatch) => {

  return { orderPizza: () => dispatch(pizzaOrder()) }
}
export default connect(mapStateToProps, mapDispatchToProps)(PizzaOrder); */
export default PizzaOrder