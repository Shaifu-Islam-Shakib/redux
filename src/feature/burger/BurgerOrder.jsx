import React from 'react';
import { pizza_order as pizzaOrder } from '../pizza/pizzaSlice.js';

const BurgerOrder = () => {

  return (
    <div >
      <h1>Burger Buns Available: 1000</h1>
      <button className="bg-amber-300 p-1.5 rounded mt-1.5">Order Burger</button>
    </div>
  )
};

export default connect(mapStateToProps, mapDispatchToProps)(BurgerOrder);