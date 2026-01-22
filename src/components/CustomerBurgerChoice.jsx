import { orderBurger } from './redux/index.js';
import { connect } from 'react-redux';
import React, { useState } from 'react';
const CustomerBurgerChoice = ({ burgerBuns, orderBurger }) => {
  const [number, setNumber] = useState(1)
  return (
    <div className="p-10 m-10 bg-gray-400 text-white flex justify-center items-center flex-col gap-1.5">
      <h2 className="text-center">Number of Burgar Buns available: <span className="font-black">{burgerBuns}</span></h2>
      <input className="text-black p-1.5 mt-1.5 border-0 " type="text" placeholder='Enter your item' value={number} onChange={(e) => setNumber(e.target.value)} />
      <button onClick={() => {
        orderBurger(number)
        setNumber(1)
      }} className="bg-amber-400  p-1.5 rounded">Order Burger</button>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    burgerBuns: state.burger.burgerBuns
  }
}
const mapDispatchToProps = (dispatch) => {
  return {
    orderBurger: (num) => dispatch(orderBurger(num))
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(CustomerBurgerChoice);