import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoVolumeHighOutline, IoVolumeMuteOutline } from "react-icons/io5";
import { TbArrowsShuffle } from "react-icons/tb";
import { RiLoopRightLine } from "react-icons/ri";
import { setVolume, setMuted, toggleShuffle, toggleRepeat, setPlaybackRate } from "../../store/slices/playerSlice";
import "../../css/footer/Feature.css";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

const Features = () => {
  const dispatch = useDispatch();
  const { volume, muted, shuffle, repeat, playbackRate } = useSelector((s) => s.player);

  return (
    <div className="features-root">
      <div className="features-row">
        <button
          type="button"
          className="features-btn"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={() => dispatch(setMuted(!muted))}
        >
          {muted ? (
            <IoVolumeMuteOutline color="#a855f7" size={26} />
          ) : (
            <IoVolumeHighOutline color="#a855f7" size={26} />
          )}
        </button>
        <button
          type="button"
          className="features-btn"
          aria-label="shuffle"
          onClick={() => dispatch(toggleShuffle())}
        >
          <TbArrowsShuffle color={shuffle ? "#a855f7" : "#9ca3af"} size={26} />
        </button>
        <button
          type="button"
          className="features-btn"
          aria-label="loop"
          onClick={() => dispatch(toggleRepeat())}
        >
          <RiLoopRightLine color={repeat ? "#a855f7" : "#9ca3af"} size={26} />
        </button>
        <label className="features-speed-label">
          <select
            className="features-speed-select"
            value={playbackRate}
            onChange={(e) => dispatch(setPlaybackRate(Number(e.target.value)))}
          >
            {SPEEDS.map((s) => (
              <option key={s} value={s}>{s}x</option>
            ))}
          </select>
        </label>
      </div>
      <div className="features-volume-wrapper">
        <input
          type="range"
          min={0}
          max={100}
          value={muted ? 0 : volume * 100}
          onChange={(e) => {
            dispatch(setVolume(Number(e.target.value) / 100));
            if (muted) dispatch(setMuted(false));
          }}
          className="features-volume-range"
        />
      </div>
    </div>
  );
};

export default Features;
