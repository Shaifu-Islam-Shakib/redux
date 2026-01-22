
const initialState = {
  burgerBuns: 1000
};
const burgerSlice = createSlice({
  name: 'burger',
  initialState,
  reducers: {
    burger_order: (state, action) => {
      state.burgerBuns--;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(pizzaOrder, (state, action) => {
      state.burgerBuns--;
    });
  }
});
const burgerReducer = burgerSlice.reducer;
const { burger_order } = burgerSlice.actions;
export {
  burgerReducer, burger_order
} 