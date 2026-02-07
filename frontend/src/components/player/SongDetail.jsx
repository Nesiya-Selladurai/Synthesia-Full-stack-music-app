import React from "react";
import "../../css/footer/SongDetail.css";

const fallback = {
  name: "Song not selected",
  artist_name: "Not selected",
  cover: "https://usercontent.jamendo.com?type=album&id=24&width=300&trackid=168",
};

const SongDetail = ({ currentSong }) => {
  const data = currentSong || fallback;
  const image = data.cover || fallback.cover;

  return (
    <div className="songdetail-root">
      <div className="songdetail-image-wrapper">
        <img src={image} alt={data.name} className="songdetail-image" />
      </div>
      <div className="songdetail-text">
        <h3 className="songdetail-title">{data.name}</h3>
        <p className="songdetail-artist">{data.artist_name}</p>
      </div>
    </div>
  );
};

export default SongDetail;
