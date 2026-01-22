import { FETCH_REQUEST, FETCH_SUCCESS, FETCH_ERROR } from './CarTypes.js';
const initialState = {
  loading: false,
  cars: [],
  error: false
};
const carReducer = (state = initialState, action) => {
  
  switch (action.type) {
    case FETCH_REQUEST:
      return {
        ...state, loading: true
      };

    case FETCH_SUCCESS:
      return {
        ...state, cars: action.payload, loading: false
      };

    case FETCH_ERROR:
      return {
        ...state, error: action.payload, loading: false
      };


    default:
      return state;
  }
};

export default carReducer;