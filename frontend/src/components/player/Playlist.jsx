import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCategory, fetchSongs } from "../../store/slices/songsSlice";
import "../../css/mainArea/Playlist.css";

const CATEGORIES = [
  { _id: "1", label: "Workout", img: "https://media.istockphoto.com/id/904837138/vector/folded-white-paper-heart-icon-with-shadow-on-red-background-minimal-flat-red-love-symbol.jpg?s=170667a&w=0&k=20&c=CmncVqn5htsD8x6ENBt2bLnhyUluMJuD8VpZbPEwHWE=" },
  { _id: "2", label: "Chill", img: "https://media.istockphoto.com/id/1073941846/vector/3d-sound-waves-with-colored-dots-big-data-abstract-visualization.jpg?s=612x612&w=0&k=20&c=duxGn_eTDtlYqKyLvv0OAHibwv0dA5xRU3TGQEgGjwQ=" },
  { _id: "3", label: "Happy", img: "https://thumbs.dreamstime.com/b/cassette-tape-eighties-inspired-retro-colors-vintage-music-theme-blended-modern-art-deep-space-elements-featuring-mix-414923588.jpg" },
  { _id: "4", label: "Relaxing", img: "https://media.istockphoto.com/id/636342222/photo/man-running-outdoors.jpg?s=612x612&w=0&k=20&c=i-igbJRtN_-xux2ErLQMNUBQ9ekRsMxTymv_5TlVJgU=" },
  { _id: "5", label: "Rock", img: "https://media.istockphoto.com/id/958707426/vector/monochrome-antique-hipster-vintage-label-badge-crest-rock-and-roll-for-flyer-poster-logo-or-t.jpg?s=1024x1024&w=is&k=20&c=bES_zaAIR4z4IcvRQQeUq9fjcc7pGGxzuV_2Hi_ziS4=" },
];

const Playlist = () => {
  const dispatch = useDispatch();
  const playlists = useSelector((s) => s.songs.playlists) || [];
  const selectedCategory = useSelector((s) => s.songs.selectedCategory) || "";
  const items = playlists.length ? playlists : CATEGORIES;

  const handleCategoryClick = (item) => {
    dispatch(setSelectedCategory(item.label));
    dispatch(fetchSongs({ search: item.label }));
  };

  return (
    <div className="playlist-root">
      <h1 className="playlist-title">Playlists</h1>
      <div className="playlist-wrapper">
        <div className="playlist-grid">
          {items.map((item) => {
            const isActive = selectedCategory === (item.label || item.name);
            return (
              <button
                type="button"
                className={`playlist-card ${isActive ? "playlist-card-active" : ""}`}
                key={item._id || item.id}
                onClick={() => handleCategoryClick(item)}
              >
                <img src={item.img} alt={item.label || item.name} className="playlist-image" />
                <h4 className="playlist-label">{item.label || item.name}</h4>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Playlist;
