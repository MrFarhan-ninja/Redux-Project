import { createSlice } from "@reduxjs/toolkit";

const myCounterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value = state.value + 1;
    },
    decrement: (state) => {
      state.value = state.value - 1;
    },
    //Not recommeded
    // incrementByAmount : (state,{payload}) =>{
    //     state.value = state.value + payload;

    // }
    reset: (state) => {
      state.value = 0;
    },
    incrementByAmount: (state, action) => {
      state.value = state.value + action.payload;
    },
  },
});
export const { increment, decrement, incrementByAmount,reset } =
  myCounterSlice.actions;
export default myCounterSlice.reducer;
