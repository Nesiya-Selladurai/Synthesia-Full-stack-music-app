import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { GiPauseButton } from "react-icons/gi";
import { FaCirclePlay } from "react-icons/fa6";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { TbPlayerTrackNextFilled, TbPlayerTrackPrevFilled } from "react-icons/tb";
import {
  togglePlay,
  setCurrentTime,
  setCurrentSong,
  play as playAction,
  pause as pauseAction,
} from "../../store/slices/playerSlice";
import { selectFormattedTime } from "../../store/slices/playerSlice";
import { usersAPI } from "../../services/api";
import { setFavourites } from "../../store/slices/authSlice";
import "../../css/footer/ControlArea.css";

const ControlArea = ({ audioRef }) => {
  const dispatch = useDispatch();
  const { isPlaying, currentTime, duration, currentSong } = useSelector((s) => s.player);
  const { queue } = useSelector((s) => s.player);
  const { user, favourites } = useSelector((s) => s.auth);
  const { current: currentStr, duration: durationStr } = useSelector(selectFormattedTime);

  const handlePlayPause = () => dispatch(togglePlay());

  const handlePrev = () => {
    if (audioRef?.current) {
      if (currentTime > 2) {
        audioRef.current.currentTime = 0;
        return;
      }
      const idx = queue.findIndex((s) => (s._id || s.id) === (currentSong?._id || currentSong?.id));
      const prev = queue[idx - 1];
      if (prev) {
        dispatch(setCurrentSong(prev));
        dispatch(playAction());
      }
    }
  };

  const handleNext = () => {
    const idx = queue.findIndex((s) => (s._id || s.id) === (currentSong?._id || currentSong?.id));
    const next = queue[idx + 1];
    if (next) {
      dispatch(setCurrentSong(next));
      dispatch(playAction());
    } else {
      dispatch(pauseAction());
      if (audioRef?.current) audioRef.current.currentTime = 0;
    }
  };

  const handleSeek = (e) => {
    const val = Number(e.target.value);
    dispatch(setCurrentTime(val));
    if (audioRef?.current) audioRef.current.currentTime = val;
  };

  const isFav = currentSong && favourites.some((f) => (f._id || f.id) === (currentSong._id || currentSong.id));

  const handleLike = async () => {
    if (!user || !currentSong) return;
    try {
      const res = await usersAPI.toggleFavourite(currentSong._id || currentSong.id);
      if (res.data?.favourites) dispatch(setFavourites(res.data.favourites));
    } catch (_) {}
  };

  return (
    <div className="control-root">
      <div className="control-buttons">
        <button type="button" aria-label="previous" className="control-icon-btn" onClick={handlePrev}>
          <TbPlayerTrackPrevFilled color="#a855f7" size={24} />
        </button>
        <button type="button" aria-label="play" className="control-play-btn" onClick={handlePlayPause}>
          {isPlaying ? (
            <GiPauseButton color="#a855f7" size={42} />
          ) : (
            <FaCirclePlay color="#a855f7" size={42} />
          )}
        </button>
        <button type="button" aria-label="next" className="control-icon-btn" onClick={handleNext}>
          <TbPlayerTrackNextFilled color="#a855f7" size={24} />
        </button>
        <button type="button" aria-label="like" className="control-icon-btn" onClick={handleLike}>
          {isFav ? (
            <FaHeart color="#a855f7" size={22} />
          ) : (
            <FaRegHeart color="#a855f7" size={22} />
          )}
        </button>
      </div>
      <div className="control-progress-wrapper">
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          className="control-progress"
        />
        <div className="control-times">
          <span>{currentStr}</span>
          <span>{durationStr}</span>
        </div>
      </div>
    </div>
  );
};

export default ControlArea;
