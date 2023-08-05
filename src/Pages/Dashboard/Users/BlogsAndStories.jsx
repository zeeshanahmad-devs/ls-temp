import React from "react";
// COMPONENTS
import BlogsStoreisEventsCard from "../DashboardComponents/BlogsStoreisEventsCard";
import DashboardNav from "../DashboardComponents/DashNav/DashboardNav";
import ProfileBanner from "../DashboardComponents/ProfileBanner";
// IMAGES
import srcImg from "../../../Assets/img/family.jpg";

// COMPONENT FUNCTION
const BlogsAndStories = () => {
  return (
    <div className="dashboardBody pb-5">
      <DashboardNav />
      {/* Banner and DP */}
      <div className="pBannerWrapper customContainer">
        <ProfileBanner
          imgSrc={srcImg}
          height="256px"
          bannerDescription="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took..."
          heading="Stories and Blogs"
        />
      </div>
      <div className="customContainer pBannerWrapper mt-3 mt-md-4 mb-5">
        <div className="pBannerContainer">
          <p className="paragraphStandard">
            <span className="primaryText">&#40;6&#41;</span> Total results found
          </p>
          <div className="row g-3 justify-content-center algin-items-center">
            <div className="col-12 col-lg-6">
              <BlogsStoreisEventsCard />
            </div>
            <div className="col-12 col-lg-6">
              <BlogsStoreisEventsCard />
            </div>
            <div className="col-12 col-lg-6">
              <BlogsStoreisEventsCard />
            </div>
            <div className="col-12 col-lg-6">
              <BlogsStoreisEventsCard />
            </div>
            <div className="col-12 col-lg-6">
              <BlogsStoreisEventsCard />
            </div>
            <div className="col-12 col-lg-6">
              <BlogsStoreisEventsCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogsAndStories;
