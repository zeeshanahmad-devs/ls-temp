import React, { useState,useEffect } from "react";
// COMPONENTS
import CreateLifestoneModal from "../DashboardComponents/CreateLifestoneModal";
import DashboardNav from "../DashboardComponents/DashNav/DashboardNav";
import LifeStonesCard from "../DashboardComponents/LifeStonesCard";
import ProfileBanner from "../DashboardComponents/ProfileBanner";
// IMAGES
import familyDinner from "../../..//Assets/img/familyDinner.jpg";
import album from "../../../Assets/img/album.jpg";
import dogCollar from "../../../Assets/img/dog-collar.jpg";
import srcImg from "../../../Assets/img/family.jpg";
import friends from "../../../Assets/img/friends.jpg";
import honorGuards from "../../../Assets/img/honorGuards.jpg";
import lestWeForget from "../../../Assets/img/lestWeForget.jpg";
import photoWall from "../../../Assets/img/photoWall.jpg";
import solidersMemory from "../../../Assets/img/solidersMemory.jpg";
import headerBg from "../../../Assets/img/sunsetAndTree.jpg";
import tanDog from "../../../Assets/img/tanDog.jpg";
// ICONS
import { PlusCircleFill } from "react-bootstrap-icons";
import Cookies from "js-cookie";
import { fetchHumans } from "../../../api";
import { CircularProgress } from "@mui/material";


const LifeStones = () => {
  const [showModal, setShowModal] = useState(false);
  const [humanData, setHumanData] = useState(null);
  const [isLoading, setIsloading] = useState(false);
  const token = Cookies.get("Token");
  const handleCreateLifestone = () => {
    setShowModal(!showModal);
  };

  useEffect(() => {
    fetchHumans(setHumanData,setIsloading,token);
  }, [])
  
  // Jsx
  return (
    <div className="dashboardBody pb-md-5 pb-4">
      <div className="lifestoneBackdrop"></div>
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
      {/* Cards */}
      <div className="customContainer mt-3 mt-md-4 customMarginBottom">
        <div className="dashboardBgCard overflow-hiddne">
          <div className="row g-3 justify-content-start align-items-center">
            <div className="col-12 my-4 py-2">
              <h2 className="secondaryHeading fw-bold">
                Your <span className="primaryText">LifeStones</span>
              </h2>
            </div>
            <div className="col-12 col-md-6 col-lg-4 col-xl-3">
              {
                humanData && humanData !=null && humanData.length > 0 ?
                isLoading ? <CircularProgress/> : humanData.map((human,index)=>{
                    return (
                      <LifeStonesCard
                        key={index}
                        headerBg={headerBg}
                        lifestoneImg={null}
                        title={human?.name}
                        description={human?.bio}
                        access="Public"
                        lsLink="/pet-lifestone"
                      />
                    )
                  }) : 
                  <h2 className="secondaryHeading fw-bold" style={{textAlign:'center'}}>
                    <span className="primaryText">No Data Found</span>
                  </h2>
              }
              {/* <LifeStonesCard
                headerBg={headerBg}
                lifestoneImg={tanDog}
                title="Hazel Rashid"
                description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's "
                access="Public"
                lsLink="/pet-lifestone"
              /> */}
            </div>
            <div className="col-12 col-md-6 col-lg-4 col-xl-3">
              <div className="lifeStoneCardWrapper">
                <div
                  className="addLifestoneBtn"
                  onClick={handleCreateLifestone}
                >
                  <div className="addLifestoneBtnPlus">
                    <PlusCircleFill />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CreateLifestoneModal
          show={showModal}
          modalHandler={handleCreateLifestone}
          title="Create a Lifestone"
          modalFor="createLifestone"
        />
      </div>
      {/* Photo Grid */}
      <div className="dLifestoneGrid mb-4 mb-md-5 pb-2 pb-md-5">
        <div className="row g-0 justify-content-center align-items-center">
          <div className="wallImg">
            <img src={friends} alt="" />
          </div>
          <div className="wallImg">
            <img src={album} alt="" />
          </div>
          <div className="wallImg">
            <img src={photoWall} alt="" />
          </div>
          <div className="wallImg">
            <img src={familyDinner} alt="" />
          </div>
          <div className="wallImg">
            <img src={solidersMemory} alt="" />
          </div>
          <div className="wallImg">
            <img src={honorGuards} alt="" />
          </div>
          <div className="wallImg">
            <img src={lestWeForget} alt="" />
          </div>
          <div className="wallImg">
            <img src={dogCollar} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifeStones;
