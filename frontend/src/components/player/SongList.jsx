import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentSong, setQueue, play } from "../../store/slices/playerSlice";
import "../../css/mainArea/SongList.css";

const toPlayerSong = (s) => ({
  _id: s._id || s.id,
  name: s.name,
  artist_name: s.artist_name,
  cover: s.cover,
  releasedate: s.releasedate,
  duration: s.duration,
  durationSeconds: s.durationSeconds || 0,
  audioUrl: s.audioUrl,
});

const SongList = ({ songs }) => {
  const dispatch = useDispatch();
  const currentSong = useSelector((s) => s.player.currentSong);
  const currentId = currentSong?._id || currentSong?.id;

  const handleRowClick = (song) => {
    dispatch(setCurrentSong(toPlayerSong(song)));
    dispatch(setQueue(songs.map(toPlayerSong)));
    dispatch(play());
  };

  if (!songs || songs.length === 0) {
    return (
      <div className="songlist-root">
        <div className="songlist-empty">
          <p className="songlist-empty-text">No songs found</p>
          <span className="songlist-empty-subtext">Try searching or check back later.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="songlist-root">
      <div className="songlist-scroll">
        <table className="songlist-table">
          <colgroup>
            <col className="col-index" />
            <col className="col-name" />
            <col className="col-artist" />
            <col className="col-year" />
            <col className="col-duration" />
          </colgroup>
          <thead>
            <tr>
              <th className="songlist-th th-index">No</th>
              <th className="songlist-th">Name</th>
              <th className="songlist-th">Artist</th>
              <th className="songlist-th">Year</th>
              <th className="songlist-th th-duration">Duration</th>
            </tr>
          </thead>
          <tbody>
            {songs.map((song, index) => {
              const id = song._id || song.id;
              const isActive = id === currentId;
              return (
                <tr
                  key={id}
                  className={`songlist-row ${isActive ? "songlist-row-active" : ""}`}
                  onClick={() => handleRowClick(song)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && handleRowClick(song)}
                >
                  <td className="songlist-td td-index">{index + 1}</td>
                  <td className="songlist-td">{song.name}</td>
                  <td className="songlist-td">{song.artist_name}</td>
                  <td className="songlist-td">{song.releasedate}</td>
                  <td className="songlist-td td-duration">{song.duration}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SongList;
