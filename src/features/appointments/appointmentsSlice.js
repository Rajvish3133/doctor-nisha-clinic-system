import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const initialState = loadFromStorage("cms_appointments", []);

const appointmentsSlice = createSlice({
  name: "appointments",
  initialState,
  reducers: {
    book(state, action) {
      state.push({
        id: "a_" + Math.random().toString(36).slice(2, 9),
        status: "booked",
        ...action.payload,
      });
      saveToStorage("cms_appointments", state);
    },
    cancel(state, action) {
      const idx = state.findIndex((a) => a.id === action.payload.id);
      if (idx >= 0) {
        state[idx].status = "cancelled";
        saveToStorage("cms_appointments", state);
      }
    },
  },
});

export const { book, cancel } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;
