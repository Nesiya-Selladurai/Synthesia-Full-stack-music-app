import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setSearch, fetchSongs } from "../../store/slices/songsSlice";
import "../../css/search/SearchBar.css";

const SearchBar = () => {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearch(value));
    dispatch(fetchSongs({ search: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="searchbar-root">
      <div className="searchbar-input-wrapper">
        <input
          type="text"
          placeholder="Search songs..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="searchbar-input"
        />
      </div>
      <button type="submit" className="btn-primary" style={{ marginLeft: 8, marginTop: 8 }}>
        Search
      </button>
    </form>
  );
};

export default SearchBar;
