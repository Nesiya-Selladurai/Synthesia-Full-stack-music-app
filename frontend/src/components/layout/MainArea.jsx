import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Auth from "../auth/Auth";
import Playlist from "../player/Playlist";
import SearchBar from "../search/SearchBar";
import SongList from "../player/SongList";
import SongGrid from "../songs/SongGrid";
import { fetchSongs, setSearch } from "../../store/slices/songsSlice";
import "../../css/mainArea/MainArea.css";

const MainArea = () => {
  const dispatch = useDispatch();
  const view = useSelector((s) => s.songs.view ?? "home");
  const { list: songs, search, selectedCategory } = useSelector((s) => s.songs);
  const { favourites } = useSelector((s) => s.auth);

  useEffect(() => {
    if (view === "search" && search) dispatch(fetchSongs({ search }));
    else if (view === "home") dispatch(fetchSongs({ search: selectedCategory || "music" }));
  }, [view, search, selectedCategory, dispatch]);

  const displaySongs = view === "home" || view === "search" ? songs : favourites || [];

  return (
    <div className="mainarea-root">
      <div className="mainarea-top">
        <Auth />
        {view === "home" && <Playlist />}
        {view === "search" && <SearchBar />}
      </div>
      <div className="mainarea-scroll">
        {(view === "home" || view === "search") && <SongList songs={displaySongs} />}
        {view === "favourite" && <SongGrid songs={displaySongs} />}
      </div>
    </div>
  );
};

export default MainArea;
