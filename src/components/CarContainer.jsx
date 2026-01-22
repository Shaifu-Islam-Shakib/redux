import { fetchCar } from './redux/index.js';
import { useEffect } from 'react';
import { connect } from 'react-redux';
const CarContainer = ({ cars, fetchCars }) => {
  console.log(cars.error);
  useEffect(() => {
    fetchCars();
  }, []);
  return (

    <div>
      {cars.error && <h1>{cars.error}</h1>}
      {cars.cars && cars.cars.map(car =><p>{car.name}</p>)}
    </div >
  )
};

const mapStateToProps = (state) => {
  return {
    cars: state.car
  }
};
const mapDispatchToProps = (dispatch) => {
  return {
    fetchCars: () => dispatch(fetchCar())
  }
};
export default connect(mapStateToProps, mapDispatchToProps)(CarContainer);