import { createSlice } from '@reduxjs/toolkit';
import { useSelector, useDispatch } from 'react-redux';

const initialState = {
  pizzaBase: 1000
};
const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    pizza_order: (state, action) => {
      state.pizzaBase--;
    }
  }
});

const pizzaReducer = pizzaSlice.reducer;
const { pizza_order } = pizzaSlice.actions;

export {
  pizzaReducer, pizza_order
};