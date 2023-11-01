// REACT
import React, { useEffect, useRef, useState } from "react";
// COMPONENTS
import WhyChooseUs from "../Components/Cards/WhyChooseUs";
import Footer from "../Layouts/Footer/Footer";
import Navbar from "../Layouts/Header/NavBar";
import RecomSlider from "../Layouts/Sliders/RecomSlider";
import OurApp from "../Layouts/UI/OurApp";
// IMAGES
import heroImage from "../Assets/img/image4.png";
import lifeStoneIcon from "../Assets/img/logo.svg";
import playBtn from "../Assets/img/play-svgrepo-com.svg";
import videoIntro from "../Assets/videos/whyChooseUsVideo.mp4";
// ICONS
import {
  ArrowDownShort,
  ArrowRight,
  CameraFill,
  ImageFill,
} from "react-bootstrap-icons";
import { Link } from "react-router-dom";

import Cookies from "js-cookie";

// COMPONENT FUNCTION
const HomeScreen = () => {
  // States
  const [fadeClass, setFadeClass] = useState({ fade: "fade-in" });
  const [wordOrder, setWordOrder] = useState(0);

  const FADE_INTERVAL_MS = 1500;
  const WORD_CHANGE_INTERVAL_MS = FADE_INTERVAL_MS * 2;
  const WORDS_TO_ANIMATE = [
    "Monuments",
    "Headstones",
    "Urns",
    "Military Crosses",
  ];

  const videoRef = useRef();
  const videoGuideRef = useRef();

  // Handlers
  const [hideBtn, setHideBtn] = useState(false);

  const handleClickVideoGuide = () => {
    if (videoGuideRef.current.paused === true) {
      videoGuideRef.current.play();
      setHideBtn(true);
    } else {
      videoGuideRef.current.pause();
      setHideBtn(false);
    }
  };

  const handleClickPlayBtn = () => {
    if (videoRef.current.paused === true) {
      videoRef.current.play();
    } else videoRef.current.pause();
  };

  const getWindowWidth = () => {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  };

  const [screenSize, setScreenSize] = useState(getWindowWidth());
  const [name, setName] = useState(null);
  const [type, setType] = useState(null);
  const [dob, setDob] = useState(null);
  const [dod, setDod] = useState(null);
  const token = Cookies.get("Token");

  useEffect(() => {
    const updateDimension = () => {
      setScreenSize(getWindowWidth());
    };
    window.addEventListener("resize", updateDimension);

    return () => {
      window.removeEventListener("resize", updateDimension);
    };
  }, []);

  let control = true;
  if (screenSize.width >= 991) {
    control = false;
  } else control = true;

  useEffect(() => {
    const fadeTimeout = setInterval(() => {
      fadeClass.fade === "fade-in"
        ? setFadeClass({ fade: "fade-out" })
        : setFadeClass({ fade: "fade-in" });
    }, FADE_INTERVAL_MS);

    return () => clearInterval(fadeTimeout);
  }, [fadeClass]);

  useEffect(() => {
    const wordTimeout = setInterval(() => {
      setWordOrder(
        (prevWordOrder) => (prevWordOrder + 1) % WORDS_TO_ANIMATE.length
      );
    }, WORD_CHANGE_INTERVAL_MS);

    return () => clearInterval(wordTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = () => {
      const searchParams = `?name=${name}&type=${type}&dob=${dob}&dod=${dod}`;
      return `/list${searchParams}`;
  };
  return (
    <div>
      {/* Header */}
      <div className="">
        <Navbar selectedNav="home" />
      </div>
      <div className="customMarginBottom heroSectionHome">
        <div
          className="heroSectionWrapper"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="customContainer">
            <div className="row g-3 justify-content-center mb-5" style={{ background: '#5bb4d6', borderRadius: '10px' }}>
              <div className="col-2 mb-3 mb-lg-4 position-relative">
                <label htmlFor="name" className="form-label">
                  Name:
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Name"
                  className="form-control inputSearchField"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>
              <div className="col-2 mb-3 mb-lg-4 position-relative">
                <label htmlFor="type" className="form-label">
                  Type:
                </label>
                <select
                  name="type"
                  id="type"
                  className="form-control findLocatoin inputSearchField"
                  // onChange={(e) => {
                  //   // setRelation_id(e.target.options[e.target.selectedIndex].id)
                  // }}
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option>Select Type</option>
                  <option value="human" id="person">Person</option>
                  <option value="pets" id="pet">Pet</option>
                </select>
              </div>
              <div className="col-2 mb-3 mb-lg-4 position-relative">
                <label htmlFor="lsdob" className="form-label">
                  Date of Birth:
                </label>
                <input
                  id="lsdob"
                  type="date"
                  className="form-control w-100 paragraphStandard inputSearchField"
                  name="dob"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>
              <div className="col-2 mb-3 mb-lg-4 position-relative">
                <label htmlFor="lsdd" className="form-label">
                  Date of Death:
                </label>
                <input
                  id="lsdd"
                  type="date"
                  className="form-control w-100 paragraphStandard inputSearchField"
                  name="dod"
                  value={dod}
                  onChange={(e) => setDod(e.target.value)}
                />
              </div>
              <div className="col-2 mb-3 mb-lg-4" style={{ display: 'flex', alignItems: 'end' }}>
                <Link to={handleSearch()} className="btnBase btnPrimary w-100" style={{ background: '#5cb491', textAlign: 'center' }}>
                  Search
                </Link>


              </div>
            </div>
            <div className="heroIconWrapper mb-3 mb-md-4 mb-lg-5">
              <img src={lifeStoneIcon} alt="life stone icon" />
            </div>
            <section className="mb-3 mb-md-4 mb-lg-5 sequenceTextContainer">
              <p>Help preserve memories with us</p>
              <h1 className="sequencePhrases">
                Digitizing
                <span className={fadeClass.fade}>
                  {" "}
                  {WORDS_TO_ANIMATE[wordOrder]}{" "}
                </span>
                Into a <br /> Virtual Experience
              </h1>
            </section>
            <div className="heroSectionBtnWrapper">
              <button className="btnBase btnPrimary heroBtn">
                Get Started
              </button>
            </div>
          </div>
        </div>
        {/* Ribbon */}
        <div className="heroRibbon">
          <div className="customContainer heroRibbonContent">
            <div className="uploadImageBtn">
              <div className="ribbonUploadBtn">
                <CameraFill />
              </div>
            </div>
            {/* <div className='uploadImageBtnHelper'></div> */}
            <div className="row g-3 justify-content-between align-items-center">
              {/* Quote */}
              <div className="col-sm-4 col-lg-3 heroRibbonQuote">
                <p>
                  Just because they&apos;re gone, doesn&apos;t mean they&apos;re
                  forgotten
                </p>
              </div>
              {/* Scroll Down */}
              <div className="d-sm-block d-none col-auto col-lg-3 text-center ">
                <div className="scrollDown">
                  <div className="row g-0 justify-content-center align-items-center">
                    <div className="col-12">
                      <p className="mb-0 text-center">
                        Scrol <br />
                        Down
                      </p>
                    </div>
                    <div className="col-12 scrollDownArrow">
                      <ArrowDownShort />
                    </div>
                  </div>
                </div>
              </div>
              {/* Link */}
              <div className="d-sm-block d-none col-4 col-lg-3 heroRibbonAbout">
                <p>
                  Lifestone gives you the platform to collaboratively create a
                  lasting legacy for your loved ones
                </p>
                <Link to="/about-us" className="heroRibbonLink">
                  find out more{" "}
                  <span>
                    <ArrowRight />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Video Guide */}
      <div className="videoGuideWrapper customMarginBottom">
        <div className="customContainer">
          <div className="row g-0 justify-content-center align-items-center">
            <div className="col-12 videoGuideVideo align-self-center">
              <div className="guideVideoInnerWrapper">
                <video
                  controls={false}
                  ref={videoGuideRef}
                  onClick={handleClickVideoGuide}
                >
                  <source src={videoIntro} type="video/mp4" />
                </video>
                {!hideBtn ? <div className="videoGuideOverlay"></div> : null}
                <div
                  className={hideBtn ? "d-none playBtn" : "playBtn"}
                  onClick={handleClickVideoGuide}
                >
                  <img src={playBtn} alt="video play button" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Why Choose Us */}
      <div className="chooseUsWrapper customMarginBottom">
        <div className="customContainer">
          <div className="row g-3 justify-content-center align-items-center">
            <div className="col-12 col-lg-5 col-xxl-6">
              <section>
                <h1 className="primaryHeading">
                  Why <br />
                  <span className="">Choose Us?</span>
                </h1>
                <p>
                  Empathy and compassion is at the <br />
                  core of what we do.
                </p>
              </section>
              <div className="videoIntroWrapper mt-5">
                <div className="bgBlock"></div>
                <div className="videoWrapper">
                  <video controls={control} ref={videoRef}>
                    <source src={videoIntro} type="video/mp4" />
                  </video>
                </div>
                <div className="playBtn" onClick={handleClickPlayBtn}>
                  <img src={playBtn} alt="video play button" />
                </div>
              </div>
            </div>
            <div className="col-lg-7 col-xxl-6 overflow-hidden">
              <div className="row g-4 justify-content-center align-items-center">
                <div className="col-12 col-sm-6">
                  <div>
                    <WhyChooseUs
                      icon={<ImageFill />}
                      heading="Image Recognition"
                      bodyTxt="LifeStone is the first application to use the power of image recognition to enable any user to scan a final resting place, monument, or other commemorative object to engage with the memories of departed loved ones. No need for QR codes that deface your loved one's resting place."
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div>
                    <WhyChooseUs
                      icon={<ImageFill />}
                      heading="Collaboration & Community"
                      bodyTxt="We eliminate the problem of having memories scattered across phones, photo albums, and other devices. Communally upload your stories and media into their LifeStone and tell their story together."
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div>
                    <WhyChooseUs
                      icon={<ImageFill />}
                      heading="We're Free!"
                      bodyTxt="We know losing a loved one can be costly. We don't want their legacy preservation to burden you, which is why we've worked hard to bring you a free app while maintaining a dedicated and respectful platform to remembering those who have passed."
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div>
                    <WhyChooseUs
                      icon={<ImageFill />}
                      heading="Built-in admin controls"
                      bodyTxt="We know your loved ones legacy means everything to you. We've built in the ability for you to approve content from other users before it gets posted to their LifeStone."
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our App */}
      <div className="customMarginBottom">
        <OurApp />
      </div>
      {/* Recommendations */}
      <div className="customContainer customMarginBottom">
        <h1 className="primaryHeading text-center storyHeading mb-3 mb-xl-4">
          What Our Users Say
        </h1>
        <div className="overflow-hidden">
          <div className="row g-3 justify-content-center align-items-center">
            <div className="col-12">
              <RecomSlider />
            </div>
          </div>
        </div>
      </div>
      {/* Contact Us */}
      <div className="contactUs customMarginBottom">
        <div className="customeContainer overlay overflow-hidden">
          <div className="row g-0 align-items-center justify-content-center my-4 my-xl-5 mx-auto contactFormWrapper">
            <div className="col-12 text-center">
              <h1 className="primaryHeading text-white">Contact Us</h1>
            </div>
            <div className="col-12 overfolow-hidden">
              <form className="row g-3">
                <div className="col-12">
                  {/* add name and value feilds when integrating */}
                  <input
                    type="text"
                    className="subEmail text-white"
                    placeholder="Enter Name"
                    aria-label="name"
                    name="full name"
                  />
                </div>
                <div className="col-12">
                  {/* add name and value feilds when integrating */}
                  <input
                    type="email"
                    className="subEmail text-white"
                    placeholder="Enter Email"
                    aria-label="email"
                    name="email"
                    required
                  />
                </div>
                <div className="col-12">
                  {/* add name and value feilds when integrating */}
                  <textarea
                    rows="10"
                    cols="50"
                    placeholder="Enter Your Message"
                    name="contact message"
                    aria-label="contact message"
                    className="contactMessage"
                  ></textarea>
                </div>
                <div className="col-12">
                  <label htmlFor="newsLettersSub" className="newsFormControl">
                    <input
                      name="newsletters"
                      type="checkbox"
                      id="newsLettersSub"
                      className="newsLettersSub"
                    />
                    Sign up for our email list for updates, promotions, and
                    more.
                  </label>
                </div>
              </form>
              <div className="text-center mt-4 mt-xl-5">
                <button className="btnBase btnPrimary msgSendBtn">
                  Send Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Subscribe */}
      <div className="subscribeWrapper">
        <div className="customContainer overflow-hidden">
          <div className="row g-2 justify-content-center align-items-center ">
            <div className="col-12 col-lg-3 col-xl-2 text-center text-lg-start">
              <h2 className="secondaryHeading fw-bold">Subscribe</h2>
            </div>
            <div className="col-12 col-lg-6 col-xl-8">
              <input
                type="email"
                placeholder="Enter email here"
                className="subEmail"
              />
            </div>
            <div className="col-12 col-lg-3 col-xl-2 text-center text-lg-end mt-4 pt-2 pt-lg-0 mt-lg-0">
              <button className="subSignUpBtn">Sign Up</button>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomeScreen;
