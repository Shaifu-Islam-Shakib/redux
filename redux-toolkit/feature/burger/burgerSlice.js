import { createSlice } from '@reduxjs/toolkit';
import { pizzaAction } from '../pizza/pizzaSlice.js';
const initialState = {
  burgerBuns: 1000
};
const burgerSlice = createSlice({
  name: 'burger',
  initialState,
  reducers: {
    ORDER_BURGER: (state) => {
      state.burgerBuns--;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(pizzaAction.pizza_order, (state) => {
      state.burgerBuns--;
    });
  }
});
const burgerReducer = burgerSlice.reducer;
const burgerAction = burgerSlice.actions;

export {
  burgerAction, burgerReducer
};