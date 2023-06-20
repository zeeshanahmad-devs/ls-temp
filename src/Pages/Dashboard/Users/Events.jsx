import React from 'react'
// COMPONENTS
import DashboardNav from '../DashboardComponents/DashboardNav';
import ProfileBanner from '../DashboardComponents/ProfileBanner';
import BlogsStoreisEventsCard from '../DashboardComponents/BlogsStoreisEventsCard';
// IMAGES
import srcImg from "../../../Assets/img/family.jpg";


// COMPONENT FUNCTION
const Events = () => {
  return (
    <div className='dashboardBody pb-5'>
      <DashboardNav />
      {/* Banner and DP */}
      <div className='pBannerWrapper customContainer'>
        <ProfileBanner imgSrc={srcImg} height="256px" bannerDescription="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took..." heading="Events" />
      </div>
      <div className='customContainer pBannerWrapper mt-3 mt-md-4 mb-5'>
        <div className='pBannerContainer'>
          <div className='eventsBtns my-3 pb-3 '>
            <div className='row g-0 align-items-center'>
              <div className='col-12 col-sm-auto'>
                <button className='btnBase primaryBg rounded-1 connect'>
                  I am in
                </button>
              </div>
              <div className='col-12 col-sm-auto ms-sm-3 mt-3 mt-sm-0'>
                <button className='btnBase lightBg rounded-1 ignore primaryText'>
                  I am out
                </button>
              </div>
            </div>
          </div>
          <div className='row g-3 justify-content-center algin-items-center'>
            <div className='col-12 col-lg-6'>
              <BlogsStoreisEventsCard />
            </div>
            <div className='col-12 col-lg-6'>
              <BlogsStoreisEventsCard />
            </div>
            <div className='col-12 col-lg-6'>
              <BlogsStoreisEventsCard />
            </div>
            <div className='col-12 col-lg-6'>
              <BlogsStoreisEventsCard />
            </div>
            <div className='col-12 col-lg-6'>
              <BlogsStoreisEventsCard />
            </div>
            <div className='col-12 col-lg-6'>
              <BlogsStoreisEventsCard />
            </div>
          </div>
        </div>
      </div>
    </div >
  )
}

export default Events