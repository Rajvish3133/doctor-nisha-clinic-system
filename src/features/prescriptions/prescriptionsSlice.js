import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const initialState = loadFromStorage("cms_prescriptions", []);

const prescriptionsSlice = createSlice({
  name: "prescriptions",
  initialState,
  reducers: {
    add(state, action) {
      state.push({
        id: "r_" + Math.random().toString(36).slice(2, 9),
        date: new Date().toISOString(),
        ...action.payload,
      });
      saveToStorage("cms_prescriptions", state);
    },
  },
});

export const { add } = prescriptionsSlice.actions;
export default prescriptionsSlice.reducer;
