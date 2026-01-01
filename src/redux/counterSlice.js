// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   value: 0,
//   history: [0],
//   page: 1,
//   pageSize: 5,
// };

// const counterSlice = createSlice({
//   name: "counter",
//   initialState,
//   reducers: {
//     increment: (state) => {
//       state.value += 1;
//       state.history.push(state.value);
//     },

//     decrement: (state) => {
//       state.value -= 1;
//       state.history.push(state.value);
//     },

//     reset: (state) => {
//       state.value = 0;
//       state.history.push(0);
//     },

//     setPage: (state, action) => {
//       state.page = action.payload;
//     },
//   },
// });

// export const { increment, decrement, reset, setPage } =
//   counterSlice.actions;

// export default counterSlice.reducer;