import React, { useState } from "react";
// COMPONENTS
import DashboardNav from "../DashboardComponents/DashNav/DashboardNav";
import DashboardSimpleModal from "../DashboardComponents/DashboardSimpleModal";
import ProfileBanner from "../DashboardComponents/ProfileBanner";
// IMAGES
import srcImg from "../../../Assets/img/family.jpg";
// import profileSrc from "../../../Assets/img/missLu.jpg";
// ICONS
import Cookies from "js-cookie";
import { Eye, EyeSlash } from "react-bootstrap-icons";

// COMPONENT FUNCTION
const GeneralProfile = () => {
  // States
  const [showPassword, setShowPassword] = useState(false);
  const [showRetypePassword, setShowRetypePassword] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Handlers

  const handleChngBanner = () => {
    console.log("change banner handler");
  };

  const handleChngProfileImg = () => {
    console.log("change profile img handler", showModal);
    setShowModal(!showModal);
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleShowRetypePassword = () => {
    setShowRetypePassword(!showRetypePassword);
  };

  const profileSrc = Cookies.get("profilePicture");
  console.log("getting profile picture", profileSrc);

  // Jsx
  return (
    <div className="dashboardBody">
      <DashboardNav />
      {/* Banner and DP */}
      <div className="pBannerWrapper customContainer">
        <ProfileBanner
          imgSrc={srcImg}
          height="180px"
          profileImg={profileSrc}
          handleChngBanner={handleChngBanner}
          handleChngProfileImg={handleChngProfileImg}
        />
      </div>
      {/* Form */}
      <div className="customMarginTop customContainer dashboardBgCard">
        <div className="gProfileWrapper">
          <div className="row g-3 justify-content-center align-items-center">
            <form className="w-100">
              {/* name */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpName" className="mb-1">
                  Your Name
                </label>
                <input
                  id="gpName"
                  type="text"
                  className="form-control"
                  name="name"
                  placeholder="Name"
                />
              </div>
              {/* email */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpEmail" className="mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="gpEmail"
                  name="email"
                  placeholder="email@email.com"
                />
              </div>
              {/* password */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpPassword" className="mb-1">
                  Password
                </label>
                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    id="gpPassword"
                    name="password"
                    placeholder="Password"
                  />
                  <span className="showPassword" onClick={handleShowPassword}>
                    {showPassword ? <Eye /> : <EyeSlash />}
                  </span>
                </div>
              </div>
              {/* retype password */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpRePass" className="mb-1">
                  Retype Password
                </label>
                <div className="position-relative">
                  <input
                    type={showRetypePassword ? "text" : "password"}
                    className="form-control"
                    id="gpRePass"
                    name="password"
                    placeholder="Retype Password"
                  />
                  <span
                    className="showPassword"
                    onClick={handleShowRetypePassword}
                  >
                    {showRetypePassword ? <Eye /> : <EyeSlash />}
                  </span>
                </div>
              </div>
              <div className="col-12 my-4 py-2">
                <h2 className="secondaryHeading fw-bold">
                  Legacy <span className="primaryText">contact</span>
                </h2>
                <p className="paragraphNormal">
                  Nominate someone who you trust to manage your account in the
                  event that you are unable to.
                </p>
              </div>
              {/* legacy name */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpLegacyName" className="mb-1">
                  Legacy Name
                </label>
                <input
                  id="gpLegacyName"
                  type="text"
                  className="form-control"
                  name="legacyName"
                  placeholder="Name"
                />
              </div>
              {/* email */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpLegacyEmail" className="mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="gpLegacyEmail"
                  name="legacyEmail"
                  placeholder="email@email.com"
                />
              </div>
              {/* contact no */}
              <div className="col-12 mb-3 mb-md-4">
                <label htmlFor="gpContactNum" className="mb-1">
                  Contact No.
                </label>
                <input
                  type="tel"
                  className="form-control"
                  id="gpContactNum"
                  name="contactNum"
                  placeholder="Number"
                />
              </div>
              <div className="col-12 mb-4 pb-3">
                <p className="paragraphNormal">
                  Your legacy contact can get in touch with us. But we will
                  never contact them.
                </p>
              </div>
            </form>
            <div className="row g-0">
              <div className="col-12 text-center">
                <button className="btnBase btnPrimary w-100 py-3 rounded-1">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DashboardSimpleModal
        show={showModal}
        modalHandler={handleChngProfileImg}
        title="Upload Picture"
        modalFor="uploadPicture"
      />
    </div>
  );
};

export default GeneralProfile;
