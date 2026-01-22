import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import data from '../../../src/assets/data.js';
const initialState = {
  loading: false,
  cars: [],
  error: false
};

const fetchCar = createAsyncThunk('car/fetchCar', () => {
  return data.then((res) => res)
});
const carSlice = createSlice({
  name: 'car',
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCar.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchCar.fulfilled, (state, action) => {

      state.loading = false;
      state.cars = action.payload

    });
    builder.addCase(fetchCar.rejected, (state, action) => {

      state.loading = false;
      state.error = action.error.message

    });

  }
});
console.log(fetchCar)
const carReducer = carSlice.reducer;

const carAction = fetchCar;
export { carReducer, carAction };