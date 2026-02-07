import React, { useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import SongDetail from "../player/SongDetail";
import ControlArea from "../player/ControlArea";
import Features from "../player/Features";
import {
  setCurrentTime,
  setDuration,
  play as playAction,
  pause as pauseAction,
  setCurrentSong,
  setQueue,
} from "../../store/slices/playerSlice";
import "../../css/footer/Footer.css";

const Footer = () => {
  const audioRef = useRef(null);
  const dispatch = useDispatch();
  const { currentSong, isPlaying, volume, muted, playbackRate } = useSelector((s) => s.player);
  const queue = useSelector((s) => s.player.queue);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => dispatch(setCurrentTime(audio.currentTime));
    const onLoadedMetadata = () => dispatch(setDuration(audio.duration));
    const onEnded = () => {
      dispatch(pauseAction());
      if (queue.length > 1) {
        const idx = queue.findIndex((s) => (s._id || s.id) === (currentSong?._id || currentSong?.id));
        const next = queue[idx + 1];
        if (next) {
          dispatch(setCurrentSong(next));
          dispatch(playAction());
        }
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [dispatch, currentSong, queue]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [isPlaying, currentSong]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.playbackRate = playbackRate;
  }, [playbackRate]);

  const src = currentSong?.audioUrl || "";
  const showAudio = !!src;

  return (
    <>
      {showAudio && (
        <audio
          ref={audioRef}
          src={src}
          onTimeUpdate={() => {}}
          style={{ display: "none" }}
        />
      )}
      <footer className="footer-root footer-glow">
        <SongDetail currentSong={currentSong} />
        <ControlArea audioRef={audioRef} />
        <Features />
      </footer>
    </>
  );
};

export default Footer;;
