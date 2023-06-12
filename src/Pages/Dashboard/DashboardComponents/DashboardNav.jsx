import React from 'react';
// IMAGES
import brand from "../../../Assets/img/brand-white.svg";
import profileImg from "../../../Assets/img/missLu.jpg";
// ICONS
import { Search } from 'react-bootstrap-icons';
import { Link } from 'react-router-dom';

const DashboardNav = () => {
  return (
    <div className='primaryBg dashboardNavContainer'>
      <div className='customContainer'>
        <div className='row g-0 justify-content-between align-items-center' style={{ height: "70px" }}>
          <ul className='dNavList col-auto'>
            <li>
              <Link to="/lifestones" className='text-decoration-none textWhiteMain dNavLinks'>
                Blogs
              </Link>
            </li>
            <li>
              <Link to="/lifestones" className='text-decoration-none textWhiteMain dNavLinks'>
                Events
              </Link>
            </li>
            <li>
              <Link to="/lifestones" className='text-decoration-none textWhiteMain dNavLinks'>
                LifeStones
              </Link>
            </li>
          </ul>
          <div className='col-md-5 col-lg-4 col-xl-3'>
            <img src={brand} alt='logo' />
          </div>
          <div className='col-auto'>
            <div className='row g-2 align-items-center justify-content-center'>
              <div className='searchIconBox col me-2'>
                <Search />
              </div>
              <div className='profileImg col'>
                <img src={profileImg} alt='profile' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardNav