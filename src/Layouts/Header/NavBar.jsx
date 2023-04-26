// REACT
import React, { useState } from 'react';
// REACT ROUTER
import { Link, useNavigate } from 'react-router-dom';
// STYLESHEET
import "../../Assets/css/navbar.css";
// IMAGES
import brand from "../../Assets/img/brand.svg";
import questionMark from "../../Assets/img/question-mark-circled-svgrepo-com.svg";
// COMPONENTS



// COMPONENT FUNCTION
const NavBar = ({ selectedNav }) => {
  // States
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const navigate = useNavigate();

  // Handlers
  const handleClickHamburger = () => {
    setIsNavExpanded(!isNavExpanded);
  }

  const handleClickLogin = () => navigate('/login')

  const selectedStyle = {
    home: selectedNav === "home" ? "selectedNavStyle" : "defaultNavStyle",
    howItWorks: selectedNav === "howItWorks" ? "selectedNavStyle" : "defaultNavStyle",
    commingSoon: selectedNav === "commingSoon" ? "selectedNavStyle" : "defaultNavStyle",
    about: selectedNav === "about" ? "selectedNavStyle" : "defaultNavStyle",
    contact: selectedNav === "contact" ? "selectedNavStyle" : "defaultNavStyle",
    blogs: selectedNav === "blogs" ? "selectedNavStyle" : "defaultNavStyle",
  }

  // Jsx
  return (
    <div className='customContainer'>
      <nav className='navigation'>
        <Link to='/' className='brand-name'>
          <img src={brand} alt='barnd logo' />
        </Link>
        <button className="hamburger" onClick={handleClickHamburger}>
          {/* icon from heroicons.com */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="white"
          >
            <path
              fillRule="evenodd"
              d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM9 15a1 1 0 011-1h6a1 1 0 110 2h-6a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        <div className={
          isNavExpanded ? "navigation-menu expanded" : "navigation-menu"
        }>
          <ul className='mainMenu'>
            <li>
              <Link to='/' className={`${selectedStyle.home} nav-link`}>Home</Link>
            </li>
            {/* <li>
            <Link to='/how-it-works' className={`${selectedStyle.howItWorks} nav-link`}>How It Works</Link>
          </li> */}
            <li>
              <Link to='/comming-soon' className={`${selectedStyle.commingSoon} nav-link`}>Comming Soon</Link>
            </li>
            <li>
              <Link to='/about-us' className={`${selectedStyle.about} nav-link`}>About Us</Link>
            </li>
            <li>
              <Link to='/contact-us' className={`${selectedStyle.contact} nav-link`}>Contact Us</Link>
            </li>
            <li>
              <Link to='/blogs' className={`${selectedStyle.blogs} nav-link`}>Blogs</Link>
            </li>
          </ul>
          <ul className='pt-5 pt-xl-0 justify-content-xl-end'>
            <li>
              <button className='helpBtn d-none d-xl-inline-block'>
                <img alt='question mark' src={questionMark} />
              </button>
              <Link to='/' className="nav-link defaultNavStyle d-inline d-xl-none">Need Help?</Link>
            </li>
            <li>
              <Link to='/register' className="nav-link defaultNavStyle">Register</Link>
            </li>
            <li>
              <button className='btnBase btnPrimary d-none d-xl-inline-block' onClick={handleClickLogin}>
                Login
              </button>
              <Link to='/login' className="nav-link defaultNavStyle d-inline d-xl-none">Login</Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  )
}

export default NavBar