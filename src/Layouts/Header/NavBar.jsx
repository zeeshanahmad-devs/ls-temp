// REACT
import React, { useEffect, useRef, useState } from "react";
// REACT ROUTER
import { Link, useLocation, useNavigate } from "react-router-dom";
// STYLESHEET
// import "../../Assets/css/navbar.css";
import "./navbar.css";
// ICONS
import { BsQuestionCircle } from "react-icons/bs";
// IMAGES
import logo from "../../Assets/img/brand.svg";
import hamBug from "../../Assets/img/hamburger-svgrepo-com.svg";
import Cookies from "js-cookie";

const NavBar = ({ selectedNav }) => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const hamRef = useRef();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const pMenuRef = useRef();
  const name = Cookies.get("name");
  const email = Cookies.get("email");
  const token = Cookies.get("Token");

  const profileImg = Cookies.get("profilePicture");
  // Handlers

  const handleShowMenu = () => {
    setShowProfileMenu(false);
    setShowMenu(!showMenu);
  };

  const handleClickProfileImage = () => {
    setShowMenu(false);
    setShowProfileMenu(!showProfileMenu);
  };
  const handleClickLogin = () => navigate("/login");

  const handleOutsideClick = (e) => {
    console.log(e.target);
    console.log(hamRef.current, "current ref");
    if (e.target !== hamRef.current) {
      setShowMenu(false);
    }
  };

  // Lifecycles

  useEffect(() => {
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  const handleClickDp = () =>
  navigate("/general-profile", {
    state: { from: location },
    replace: true,
  });
  const handleClickLogout = () => {
    Cookies.remove("Token");
    Cookies.remove("profilePicture");
    window.location.reload(false);
  };
  // Jsx
  return (
    <div className="navbarWrapper">
      <div className="navbarRibbon">
        <div className="customContainer">
          <div className="navContainer">
            <div className="logo">
              <img src={logo} alt="logo" />
            </div>
            <div className="menu">
              <div
                className={`menuListHolder ${showMenu && "showCollapsedMenu"}`}
              >
                <ul className="menuList">
                  <li
                    className={`menuItem ${selectedNav === "home" && "selectedNav"
                      }`}
                  >
                    <Link to="/">Home</Link>
                  </li>
                  <li
                    className={`menuItem ${selectedNav === "aboutUs" && "selectedNav"
                      }`}
                  >
                    <Link to="/about-us">About Us</Link>
                  </li>
                  <li
                    className={`menuItem ${selectedNav === "comingSoon" && "selectedNav"
                      }`}
                  >
                    <Link to="/comming-soon">Coming Soon</Link>
                  </li>
                  <li
                    className={`menuItem ${selectedNav === "contactUs" && "selectedNav"
                      }`}
                  >
                    <Link to="/contact-us">Contact Us</Link>
                  </li>
                  <li
                    className={`menuItem ${selectedNav === "blogs" && "selectedNav"
                      }`}
                  >
                    <Link to="http://54.194.147.121/">Blogs</Link>
                  </li>
                </ul>
                {
                  token ? <ul className="col-auto dNavActionables">
                  {/* Search */}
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
                </ul> :

                    <ul className="menuActoinList">
                      <li className="menuActionItemHelp">
                        <div className="menuHelpBtn">
                          <BsQuestionCircle />
                        </div>
                      </li>
                      <li
                        className={`menuActionItemRegister ${selectedNav === "register" && "selectedNav"
                          }`}
                      >
                        <Link to="/register">Rregister</Link>
                      </li>
                      <li className="menuActionItem">
                        <button
                          className="menuActionBtn"
                          onClick={handleClickLogin}
                        >
                          Login
                        </button>
                      </li>
                    </ul>
                }
              </div>
            </div>
            <div className="menuCollapsed" onClick={handleShowMenu}>
              <img src={hamBug} alt="hamburger" ref={hamRef} />
            </div>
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
      </div>
    </div>
  );
};

export default NavBar;
