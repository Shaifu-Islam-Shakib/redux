import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  pizzaBase: 1000
};
const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    pizza_order: (state) => {
       state.pizzaBase --
    }
  }
});
const pizzaAction = pizzaSlice.actions;
const pizzaReducer = pizzaSlice.reducer;
export {
  pizzaAction, pizzaReducer
};