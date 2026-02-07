import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoIosSettings } from "react-icons/io";
import { AiOutlineHome, AiOutlineSearch, AiOutlineHeart } from "react-icons/ai";
import { CiUser } from "react-icons/ci";
import logo from "../../assets/wsa-logo.jpg";
import { setView } from "../../store/slices/songsSlice";
import "../../css/sidemenu/SideMenu.css";

const SideMenu = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const view = useSelector((s) => s.songs.view ?? "home");
  const onSetView = (v) => dispatch(setView(v));

  const getNavBtnClass = (item) => `sidemenu-nav-btn ${view === item ? "active" : ""}`;

  return (
    <aside className="sidemenu-root">
      <div className="sidemenu-header">
        <img src={logo} alt="logo" className="sidemenu-logo-img" />
        <h2 className="sidemenu-logo-title">Synthesia</h2>
      </div>
      <nav className="sidemenu-nav" aria-label="Main navigation">
        <ul className="sidemenu-nav-list">
          <li>
            <button className={getNavBtnClass("home")} onClick={() => onSetView("home")}>
              <AiOutlineHome className="sidemenu-nav-icon" size={18} />
              <span>Home</span>
            </button>
          </li>
          <li>
            <button className={getNavBtnClass("search")} onClick={() => onSetView("search")}>
              <AiOutlineSearch className="sidemenu-nav-icon" size={18} />
              <span>Search</span>
            </button>
          </li>
          <li>
            <button className={getNavBtnClass("favourite")} onClick={() => onSetView("favourite")}>
              <AiOutlineHeart size={18} />
              <span>Favourite</span>
            </button>
          </li>
        </ul>
      </nav>
      <div className="flex-1"></div>
      <div className="sidemenu-profile-row">
        <div className="profile-placeholder">
          <CiUser size={30} />
        </div>
        <div className="sidemenu-username-wrapper">
          <div className="sidemenu-username">{user?.name || "Guest"}</div>
        </div>
        <div className="settings-container">
          <button type="button" className="sidemenu-settings-btn" aria-label="Settings">
            <IoIosSettings size={20} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SideMenu;
