import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import songsReducer from "./slices/songsSlice";
import playerReducer from "./slices/playerSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    songs: songsReducer,
    player: playerReducer,
  },
});
