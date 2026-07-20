import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  toasts: [], // [{ id, message, type }]
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    // `prepare` lets us generate the id here so the action creator has a
    // clean signature: addToast({ message, type }).
    addToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
      },
      prepare({ message, type = "info" }) {
        return { payload: { id: nanoid(), message, type } };
      },
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addToast, removeToast } = toastSlice.actions;
export const selectToasts = (state) => state.toast.toasts;
export default toastSlice.reducer;
