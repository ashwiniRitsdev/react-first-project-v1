import { createSlice } from "@reduxjs/toolkit";
import { fetchTodoByNumber } from "./todoThunk";

const initialState = {
  count: 6,
  todoData: null,
  todoDataLoading: false,
  todoDataError: null,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodoByNumber.pending, (state) => {
        state.todoDataLoading = true;
        state.todoDataError = null;
      })
      .addCase(fetchTodoByNumber.fulfilled, (state, action) => {
        state.todoDataLoading = false;
        state.todoData = action.payload;
      })
      .addCase(fetchTodoByNumber.rejected, (state, action) => {
        state.todoDataLoading = false;
        state.todoDataError = action.error.message;
      });
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
