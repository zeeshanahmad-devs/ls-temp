import React from "react";
// COMPONENTS
import DashboardNav from "../DashboardComponents/DashNav/DashboardNav";
import ExploringLifestonesCard from "../DashboardComponents/ExploringLifestonesCard";
import ProfileBanner from "../DashboardComponents/ProfileBanner";
// IMAGES
import clouds1 from "../../../Assets/img/clouds1.jpg";
import clouds2 from "../../../Assets/img/clouds2.jpg";
import clouds3 from "../../../Assets/img/clouds3.jpg";
import clouds4 from "../../../Assets/img/clouds4.jpg";
import clouds5 from "../../../Assets/img/clouds5.jpg";
import clouds6 from "../../../Assets/img/clouds6.jpg";
import dogo1 from "../../../Assets/img/dogo1.jpg";
import dogo2 from "../../../Assets/img/dogo2.jpg";
import dogo3 from "../../../Assets/img/dogo3.jpg";
import dogo4 from "../../../Assets/img/dogo4.jpg";
import dogo5 from "../../../Assets/img/dogo5.jpg";
import dogo6 from "../../../Assets/img/dogo6.jpg";
import srcImg from "../../../Assets/img/family.jpg";

const SuggestedLifestones = () => {
  return (
    <div className="dashboardBody pb-md-5 pb-4">
      <DashboardNav />
      {/* Banner and DP */}
      <div className="pBannerWrapper customContainer">
        <ProfileBanner
          imgSrc={srcImg}
          height="256px"
          bannerDescription="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took..."
          heading="LifeStones"
        />
      </div>
      <div className="customContainer pBannerWrapper mt-3 mt-md-4">
        <div className="pBannerContainer">
          {/* <p className='paragraphStandard'><span className='primaryText'>&#40;6&#41;</span> Total results found</p> */}
          <h3 className="tertiaryHeading">Suggested Lifestones for you</h3>
          <div className="overflow-hidden pb-3 pb-md-4">
            <div className="row g-3 align-items-center">
              <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                <ExploringLifestonesCard
                  headerImg={dogo1}
                  headerBanner={clouds1}
                  name="Lucy Combo"
                  suggested={true}
                />
              </div>
              <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                <ExploringLifestonesCard
                  headerImg={dogo2}
                  headerBanner={clouds2}
                  name="Lucy Combo"
                  suggested={true}
                />
              </div>
              <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                <ExploringLifestonesCard
                  headerImg={dogo3}
                  headerBanner={clouds3}
                  name="Lucy Combo"
                  suggested={true}
                />
              </div>
              <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                <ExploringLifestonesCard
                  headerImg={dogo4}
                  headerBanner={clouds4}
                  name="Lucy Combo"
                  suggested={true}
                />
              </div>
              <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                <ExploringLifestonesCard
                  headerImg={dogo5}
                  headerBanner={clouds5}
                  name="Lucy Combo"
                  suggested={true}
                />
              </div>
              <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                <ExploringLifestonesCard
                  headerImg={dogo6}
                  headerBanner={clouds6}
                  name="Lucy Combo"
                  suggested={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuggestedLifestones;
