import { FETCH_REQUEST, FETCH_SUCCESS, FETCH_ERROR } from './CarTypes.js';
import data from '../../../assets/data.js';
const fetchRequest = () => {
  return {
    type: FETCH_REQUEST
  };
};
const fetchSuccess = (car) => {
  return {
    type: FETCH_SUCCESS,
    payload: car
  };
};
const fetchError = (error) => {
  return {
    type: FETCH_ERROR,
    payload: error
  };
};

// thunk action creator 
const fetchCar = () => {
  return (dispatch) => {
    dispatch(fetchRequest());
    data.then(result => {
  // then body
dispatch(fetchSuccess(result));
}).catch(error => {
  // catch body
dispatch(fetchError(error.message));
});

  };
};

export {
  fetchRequest, fetchSuccess, fetchError, fetchCar
};