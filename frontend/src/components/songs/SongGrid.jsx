import React from "react";
import SongCard from "./SongCard";
import "../../css/songs/SongGrid.css";

const SongGrid = ({ songs }) => {
  if (!songs || songs.length === 0) {
    return (
      <div className="song-grid-wrapper">
        <h2 className="song-grid-heading">Favourite</h2>
        <div className="empty-text">
          No favourites yet
          <p className="empty-subtext">Like songs from Home or Search to see them here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="song-grid-wrapper">
      <h2 className="song-grid-heading">Favourite</h2>
      <div className="song-grid">
        {songs.map((song, index) => (
          <SongCard key={song._id || song.id} song={song} index={index} />
        ))}
      </div>
    </div>
  );
};

export default SongGrid;
