import Cookies from "js-cookie";
import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
// STYLES
import "./dashNav.css";
// IMAGES
import brand from "../../../../Assets/img/brand-white.svg";
import globe from "../../../../Assets/img/globe-svgrepo-com.svg";
import hamBug from "../../../../Assets/img/hamburger-white-svgrepo-com.svg";
import msgs from "../../../../Assets/img/message-right-svgrepo-com.svg";
// import profileImg from "../../../../Assets/img/missLu.jpg";
import scan from "../../../../Assets/img/scan-o-svgrepo-com.svg";
// ICONS
import { Search } from "react-bootstrap-icons";

// COMPONENT FUNCTION
const DashboardNav = () => {
  // States
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [openSearh, setOpenSearch] = useState(false);
  const hamRef = useRef();
  const pMenuRef = useRef();

  const name = Cookies.get("name");
  const email = Cookies.get("email");
  const navigate = useNavigate();
  const location = useLocation();

  const profileImg = Cookies.get("profilePicture");

  // Handlers

  const handleClickProfileImage = () => {
    setShowMenu(false);
    setShowProfileMenu(!showProfileMenu);
  };

  const handleShowMenu = () => {
    setShowProfileMenu(false);
    setShowMenu(!showMenu);
  };

  const handleScroll = () => {
    const offset = window.scrollY;
    if (offset > 200) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  const handleOutsideClick = (e) => {
    if (e.target !== hamRef.current) {
      setShowMenu(false);
    }
  };

  const handleOutsideProfileClick = (e) => {
    if (e.target !== pMenuRef.current) {
      setShowProfileMenu(false);
    }
  };

  const handleClickDp = () =>
    navigate("/general-profile", {
      state: { from: location },
      replace: true,
    });

  const handleClickSearch = () => setOpenSearch(!openSearh);

  const handleClickLogout = () => {
    Cookies.remove("Token");
    Cookies.remove("profilePicture");
    window.location.reload(false);
  };

  // Lifecycles

  useEffect(() => {
    window.addEventListener("click", handleOutsideProfileClick);
    return () => window.removeEventListener("click", handleOutsideProfileClick);
  }, []);

  useEffect(() => {
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
  });

  // Jsx
  return (
    <div
      className={`primaryBg dashboardNavContainer ${
        scrolled && "dNavScrolled"
      }`}
    >
      <div className="customContainer position-relative">
        <div
          className="row g-0 justify-content-between align-items-center"
          style={{ height: "70px" }}
        >
          <ul
            className={`dNavList col-lg-auto ${
              showMenu && "showCollapsedMenu"
            }`}
          >
            <li>
              <Link
                to="/blogs-and-stories"
                className="text-decoration-none textWhiteMain dNavLinks"
              >
                Blogs
              </Link>
            </li>
            <li>
              <Link
                to="/events"
                className="text-decoration-none textWhiteMain dNavLinks"
              >
                Events
              </Link>
            </li>
            <li>
              <Link
                to="/lifestones"
                className="text-decoration-none textWhiteMain dNavLinks"
              >
                LifeStones
              </Link>
            </li>
          </ul>
          <div className="col col-lg-auto">
            <img src={brand} alt="logo" />
          </div>
          <ul className="col-auto dNavActionables">
            {/* Search */}
            <li className={`dNavSearch ${openSearh && "showDNavSearch"}`}>
              <input type="text" placeholder="Search by Name, DOB, DOD" />
              <img src={scan} alt="scan button" />
            </li>
            <li className="searchIconBox" onClick={handleClickSearch}>
              <Search />
            </li>
            <li className="exploreIcon">
              <img src={globe} alt="explore" />
            </li>
            <li className="messagesIcon">
              <img src={msgs} alt="messages" />
            </li>
            <li className="profileImg">
              <img
                src={profileImg}
                alt="profile"
                onClick={handleClickProfileImage}
                ref={pMenuRef}
              />
            </li>
            <li className="menuCollapsed col-auto" onClick={handleShowMenu}>
              <img src={hamBug} alt="hamburger" ref={hamRef} />
            </li>
          </ul>
        </div>
        {/* Profile Menu */}
        <div
          className={`profileMenuCard ${
            showProfileMenu && "showCollapsedProfileMenu"
          }`}
        >
          <section className="pCardHeader" onClick={handleClickDp}>
            <div className="profileThumbnail">
              <img src={profileImg} alt="menu profile" />
            </div>
            <div className="profileIntro">
              <ul onClick={handleClickDp}>
                <li className="profileTitle">{name}</li>
                <li className="profileEmail">{email}</li>
              </ul>
            </div>
          </section>
          <section className="pCardBody">
            <ul className="profileNav">
              <li>
                <Link to="/lifestones">Your Lifestones</Link>
              </li>
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>Following</li>
              <li>Invite</li>
              <li>Settings</li>
            </ul>
          </section>
          <hr />
          <section className="pCardFooter">
            <h6 onClick={handleClickLogout}>Logout</h6>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DashboardNav;
