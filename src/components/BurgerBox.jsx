import { orderBurger } from './redux/index.js';
import { connect } from 'react-redux';
const BurgerBox = ({ burgerBuns, orderBurger }) => {

  return (
    <div className="p-10 m-10 bg-gray-400 text-white flex justify-center items-center flex-col gap-1.5">
      <h2 className="text-center">Number of Burgar Buns available: <span className="font-black">{burgerBuns}</span></h2>
      <button onClick={() => orderBurger()} className="bg-amber-400  p-1.5 rounded">Order Burger</button>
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
    orderBurger: () => dispatch(orderBurger())
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(BurgerBox);