import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type HabitsState = {
  completedToday: number;
};

const initialState: HabitsState = {
  completedToday: 0,
};

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    incrementCompletedToday: (state) => {
      state.completedToday += 1;
    },
    decrementCompletedToday: (state) => {
      state.completedToday = Math.max(0, state.completedToday - 1);
    },
    setCompletedToday: (state, action: PayloadAction<number>) => {
      state.completedToday = Math.max(0, action.payload);
    },
    resetCompletedToday: (state) => {
      state.completedToday = 0;
    },
  },
});

export const {
  incrementCompletedToday,
  decrementCompletedToday,
  setCompletedToday,
  resetCompletedToday,
} = habitsSlice.actions;

export default habitsSlice.reducer;
