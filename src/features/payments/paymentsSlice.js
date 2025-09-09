import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const initialState = loadFromStorage("cms_payments", []);

const paymentsSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {
    record(state, action) {
      state.push({
        id: "p_" + Math.random().toString(36).slice(2, 9),
        status: "success",
        ...action.payload,
      });
      saveToStorage("cms_payments", state);
    },
  },
});

export const { record } = paymentsSlice.actions;
export default paymentsSlice.reducer;
