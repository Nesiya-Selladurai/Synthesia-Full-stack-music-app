import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import Footer from "../components/layout/Footer";
import SideMenu from "../components/layout/SideMenu";
import MainArea from "../components/layout/MainArea";
import { fetchSongs, fetchPlaylists } from "../store/slices/songsSlice";
import "../css/pages/HomePage.css";

const Homepage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchSongs());
    dispatch(fetchPlaylists());
  }, [dispatch]);

  return (
    <div className="homepage-root">
      <div className="homepage-main-wrapper">
        <div className="homepage-sidebar">
          <SideMenu />
        </div>
        <div className="homepage-content">
          <MainArea />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Homepage;
