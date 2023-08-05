import React from "react";
// COMPONENTS
import DashboardNav from "../DashboardComponents/DashNav/DashboardNav";
import LifestoneBanner from "../DashboardComponents/LifestoneBanner";
import LsProfileDetails from "../DashboardComponents/LsProfileDetails";
import MemorySection from "../DashboardComponents/MemorySection";

// COMPONENT FUNCTION
const PersonLifestone = () => {
  // States

  // Handlers

  // Jsx
  return (
    <div className="dashboardBody pb-md-5 pb-4">
      {/* Nav */}
      <DashboardNav />
      {/* Banner */}
      <div className="pBannerWrapper customContainer">
        <LifestoneBanner />
      </div>
      {/* Profile Details */}
      <div className="customContainer pBannerWrapper pt-1 pb-4 pb-md-5 mb-4 mb-md-5">
        <LsProfileDetails rank="Rank A" />
      </div>
      {/* Memory Section */}
      <div className="customContainer pBannerWrapper">
        <MemorySection />
      </div>
    </div>
  );
};

export default PersonLifestone;
