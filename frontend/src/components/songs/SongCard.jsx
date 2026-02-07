import React from "react";
import { useDispatch } from "react-redux";
import { setCurrentSong, setQueue, play } from "../../store/slices/playerSlice";
import "../../css/songs/SongCard.css";

const SongCard = ({ song, index }) => {
  const dispatch = useDispatch();
  const handlePlay = () => {
    dispatch(setCurrentSong(toPlayerSong(song)));
    dispatch(setQueue([]));
    dispatch(play());
  };

  return (
    <div className="song-card" onClick={handlePlay} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && handlePlay()}>
      <div className="song-card-image">
        <img src={song.cover || "https://usercontent.jamendo.com?type=album&id=24&width=300"} alt={song.name} />
      </div>
      <div className="song-card-info">
        <h3 className="song-title">{song.name}</h3>
        <p className="song-artist">{song.artist_name}</p>
      </div>
    </div>
  );
};

function toPlayerSong(s) {
  return {
    _id: s._id || s.id,
    name: s.name,
    artist_name: s.artist_name,
    cover: s.cover,
    releasedate: s.releasedate,
    duration: s.duration,
    durationSeconds: s.durationSeconds || 0,
    audioUrl: s.audioUrl,
  };
}

export default SongCard;
