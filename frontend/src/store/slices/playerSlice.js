import { createSlice } from "@reduxjs/toolkit";

const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

const playerSlice = createSlice({
  name: "player",
  initialState: {
    currentSong: null,
    queue: [],
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.7,
    muted: false,
    shuffle: false,
    repeat: false,
    playbackRate: 1,
  },
  reducers: {
    setCurrentSong: (state, { payload }) => {
      state.currentSong = payload;
      state.currentTime = 0;
      state.duration = payload?.durationSeconds || 0;
    },
    setQueue: (state, { payload }) => {
      state.queue = payload || [];
    },
    play: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setCurrentTime: (state, { payload }) => {
      state.currentTime = payload;
    },
    setDuration: (state, { payload }) => {
      state.duration = payload;
    },
    setVolume: (state, { payload }) => {
      state.volume = Math.max(0, Math.min(1, payload));
    },
    setMuted: (state, { payload }) => {
      state.muted = payload;
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle;
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat;
    },
    setPlaybackRate: (state, { payload }) => {
      state.playbackRate = payload;
    },
  },
});

export const {
  setCurrentSong,
  setQueue,
  play,
  pause,
  togglePlay,
  setCurrentTime,
  setDuration,
  setVolume,
  setMuted,
  toggleShuffle,
  toggleRepeat,
  setPlaybackRate,
} = playerSlice.actions;

export const selectFormattedTime = (state) => ({
  current: formatTime(state.player.currentTime),
  duration: formatTime(state.player.duration),
});

export default playerSlice.reducer;
