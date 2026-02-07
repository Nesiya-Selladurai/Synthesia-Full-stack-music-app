import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "../../services/api";

const loadStored = () => {
  try {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    if (token && user) return { token, user: JSON.parse(user) };
  } catch (_) {}
  return { token: null, user: null };
};

const stored = loadStored();

export const signup = createAsyncThunk(
  "auth/signup",
  async (body, { rejectWithValue }) => {
    const res = await authAPI.signup(body);
    return res.data;
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (body, { rejectWithValue }) => {
    const res = await authAPI.login(body);
    return res.data;
  }
);

export const getMe = createAsyncThunk("auth/getMe", async (_, { rejectWithValue }) => {
  const res = await authAPI.getMe();
  return res.data;
});

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (email, { rejectWithValue }) => {
    const res = await authAPI.forgotPassword(email);
    return res.data;
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async ({ token, password }, { rejectWithValue }) => {
    const res = await authAPI.resetPassword(token, password);
    return res.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: stored.user,
    token: stored.token,
    loading: false,
    error: null,
    favourites: [],
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.favourites = [];
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    setFavourites: (state, { payload }) => {
      state.favourites = payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const setPending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const setFulfilled = (state, action, key) => {
      state.loading = false;
      if (action.payload?.token) {
        state.token = action.payload.token;
        state.user = action.payload.user;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      }
      if (action.payload?.user && !action.payload?.token) state.user = action.payload.user;
      if (action.payload?.user?.favourites) state.favourites = action.payload.user.favourites;
    };
    const setRejected = (state, action) => {
      state.loading = false;
      state.error = action.payload?.message || action.error?.message || "Request failed";
    };

    builder
      .addCase(signup.pending, setPending)
      .addCase(signup.fulfilled, setFulfilled)
      .addCase(signup.rejected, setRejected)
      .addCase(login.pending, setPending)
      .addCase(login.fulfilled, setFulfilled)
      .addCase(login.rejected, setRejected)
      .addCase(getMe.pending, setPending)
      .addCase(getMe.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.user) {
          state.user = action.payload.user;
          state.favourites = action.payload.user.favourites || [];
        }
      })
      .addCase(getMe.rejected, setRejected)
      .addCase(forgotPassword.pending, setPending)
      .addCase(forgotPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(forgotPassword.rejected, setRejected)
      .addCase(resetPassword.pending, setPending)
      .addCase(resetPassword.fulfilled, setFulfilled)
      .addCase(resetPassword.rejected, setRejected);
  },
});

export const { logout, setFavourites, clearError } = authSlice.actions;
export default authSlice.reducer;
