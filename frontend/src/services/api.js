import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event("auth:logout"));
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  signup: (data) => api.post("/auth/signup", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
  resetPassword: (token, password) => api.put(`/auth/reset-password/${token}`, { password }),
};

export const usersAPI = {
  updateProfile: (data) => api.put("/users/profile", data),
  toggleFavourite: (songId) => api.post("/users/favourites", { songId }),
};

export const songsAPI = {
  getSongs: (params) => api.get("/songs", { params }),
  getSongById: (id) => api.get(`/songs/${id}`),
};

export const playlistsAPI = {
  getPlaylists: () => api.get("/playlists"),
};

export default api;
