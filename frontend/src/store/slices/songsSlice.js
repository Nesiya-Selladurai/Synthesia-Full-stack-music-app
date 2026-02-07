import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { playlistsAPI } from "../../services/api";
import { fetchSongsFromPublicApi } from "../../services/publicSongsApi";

export const fetchSongs = createAsyncThunk(
  "songs/fetchSongs",
  async (params = {}, { rejectWithValue }) => {
    const search = params.search || "music";
    const data = await fetchSongsFromPublicApi({ search, limit: 30 });
    return data;
  }
);

export const fetchPlaylists = createAsyncThunk(
  "songs/fetchPlaylists",
  async (_, { rejectWithValue }) => {
    const res = await playlistsAPI.getPlaylists();
    return res.data;
  }
);

const songsSlice = createSlice({
  name: "songs",
  initialState: {
    list: [],
    playlists: [],
    search: "",
    view: "home",
    selectedCategory: "",
    loading: false,
    error: null,
  },
  reducers: {
    setSearch: (state, { payload }) => {
      state.search = payload;
    },
    setView: (state, { payload }) => {
      state.view = payload;
    },
    setSelectedCategory: (state, { payload }) => {
      state.selectedCategory = payload || "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload?.songs || [];
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message;
      })
      .addCase(fetchPlaylists.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchPlaylists.fulfilled, (state, action) => {
        state.playlists = action.payload?.playlists || [];
      });
  },
});

export const { setSearch, setView, setSelectedCategory } = songsSlice.actions;
export default songsSlice.reducer;
