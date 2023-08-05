// REACT
import React, { useEffect, useRef, useState } from "react";
// REACT ROUTER
import { Link, useNavigate } from "react-router-dom";
// STYLESHEET
// import "../../Assets/css/navbar.css";
import "./navbar.css";
// ICONS
import { BsQuestionCircle } from "react-icons/bs";
// IMAGES
import logo from "../../Assets/img/brand.svg";
import hamBug from "../../Assets/img/hamburger-svgrepo-com.svg";
// COMPONENTS

// COMPONENT FUNCTION
const NavBar = ({ selectedNav }) => {
  // States
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const hamRef = useRef();

  // Handlers

  const handleShowMenu = () => {
    setShowMenu(!showMenu);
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
                    className={`menuItem ${
                      selectedNav === "home" && "selectedNav"
                    }`}
                  >
                    <Link to="/">Home</Link>
                  </li>
                  <li
                    className={`menuItem ${
                      selectedNav === "aboutUs" && "selectedNav"
                    }`}
                  >
                    <Link to="/about-us">About Us</Link>
                  </li>
                  <li
                    className={`menuItem ${
                      selectedNav === "comingSoon" && "selectedNav"
                    }`}
                  >
                    <Link to="/comming-soon">Coming Soon</Link>
                  </li>
                  <li
                    className={`menuItem ${
                      selectedNav === "contactUs" && "selectedNav"
                    }`}
                  >
                    <Link to="/contact-us">Contact Us</Link>
                  </li>
                  <li
                    className={`menuItem ${
                      selectedNav === "blogs" && "selectedNav"
                    }`}
                  >
                    <Link to="/blogs">Blogs</Link>
                  </li>
                </ul>
                <ul className="menuActoinList">
                  <li className="menuActionItemHelp">
                    <div className="menuHelpBtn">
                      <BsQuestionCircle />
                    </div>
                  </li>
                  <li
                    className={`menuActionItemRegister ${
                      selectedNav === "register" && "selectedNav"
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
              </div>
            </div>
            <div className="menuCollapsed" onClick={handleShowMenu}>
              <img src={hamBug} alt="hamburger" ref={hamRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
