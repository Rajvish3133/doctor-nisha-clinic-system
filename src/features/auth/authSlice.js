import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const initialState = loadFromStorage("cms_auth", { token: null, user: null });

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      const email = action.payload.email;
      const prefix = email.split("@")[0].toLowerCase();
      const role = ["patient", "doctor", "staff", "admin"].includes(prefix)
        ? prefix
        : "patient";
      const user = { name: prefix, email, role };
      state.token = "fake-token-" + Math.random().toString(36).slice(2, 8);
      state.user = user;
      saveToStorage("cms_auth", state);
    },
    logout(state) {
      state.token = null;
      state.user = null;
      saveToStorage("cms_auth", state);
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
