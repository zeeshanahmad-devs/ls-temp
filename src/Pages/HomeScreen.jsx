// REACT
import React, { useEffect, useState, useRef } from 'react';
// COMPONENTS
import Navbar from '../Layouts/Header/NavBar';
import DomImages from '../Components/UI/DomImages';
import WhyChooseUs from '../Components/Cards/WhyChooseUs';
import OurApp from '../Layouts/UI/OurApp';
import Recommendations from '../Components/Cards/Recommendations';
import Footer from '../Layouts/Footer/Footer';
// IMAGES
import playBtn from "../Assets/img/play-svgrepo-com.svg";
import videoIntro from "../Assets/videos/whyChooseUsVideo.mp4";
// ICONS
import { ImageFill } from 'react-bootstrap-icons';

// COMPONENT FUNCTION
const HomeScreen = () => {

  const videoRef = useRef();
  const videoGuideRef = useRef();
  console.log("The ref: ", videoRef)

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
  }

  const handleClickPlayBtn = () => {
    if (videoRef.current.paused === true) {
      videoRef.current.play();
    } else videoRef.current.pause();
  }

  const getWindowWidth = () => {
    return {
      width: window.innerWidth,
      height: window.innerHeight
    }
  }

  const [screenSize, setScreenSize] = useState(getWindowWidth());

  useEffect(() => {
    const updateDimension = () => {
      setScreenSize(getWindowWidth())
    }
    window.addEventListener('resize', updateDimension);

    return (() => {
      window.removeEventListener('resize', updateDimension);
    })
  }, [])

  let control = true;
  if (screenSize.width >= 991) {
    control = false;
  } else control = true;

  // Jsx
  return (
    <div>
      {/* Header */}
      <div className='customContainer'>
        <Navbar selectedNav="home" />
      </div>
      <div className='customMarginBottom'></div>
      {/* Video Guide */}
      <div className='videoGuideWrapper customMarginBottom'>
        <div className='customContainer'>
          <div className='row g-0 justify-content-center align-items-center'>
            <div className='col-12 videoGuideVideo align-self-center'>
              <div className='guideVideoInnerWrapper'>
                <video controls={false} ref={videoGuideRef} onClick={handleClickVideoGuide}>
                  <source src={videoIntro} type='video/mp4' />
                </video>
                {!hideBtn ? (<div className='videoGuideOverlay'></div>) : null}
                <div className={hideBtn ? "d-none playBtn" : "playBtn"} onClick={handleClickVideoGuide} >
                  <img src={playBtn} alt='video play button' />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Why Choose Us */}
      <div className='chooseUsWrapper customMarginBottom'>
        <div className='customContainer'>
          <div className='row g-3 justify-content-center align-items-center'>
            <div className='col-12 col-lg-5 col-xxl-6'>
              <section>
                <h1 className='primaryHeading'>Why <br /><span className=''>Choose Us?</span></h1>
                <p>Empathy and compassion is at the <br />core of what we do.</p>
              </section>
              <div className='videoIntroWrapper mt-5'>
                <div className='bgBlock'></div>
                <div className='videoWrapper'>
                  <video controls={control} ref={videoRef} >
                    <source src={videoIntro} type='video/mp4' />
                  </video>
                </div>
                <div className='playBtn' onClick={handleClickPlayBtn}>
                  <img src={playBtn} alt='video play button' />
                </div>
              </div>
            </div>
            <div className='col-lg-7 col-xxl-6 overflow-hidden'>
              <div className='row g-4 justify-content-center align-items-center'>
                <div className='col-12 col-sm-6'>
                  <div>
                    <WhyChooseUs icon={<ImageFill />} heading="Image Recognition" bodyTxt="LifeStone is the first application to use the power of image recognition to enable any user to scan a final resting place, monument, or other commemorative object to engage with the memories of departed loved ones. No need for QR codes that deface your loved one's resting place." />
                  </div>
                </div>
                <div className='col-12 col-sm-6'>
                  <div>
                    <WhyChooseUs icon={<ImageFill />} heading="Collaboration & Community" bodyTxt="We eliminate the problem of having memories scattered across phones, photo albums, and other devices. Communally upload your stories and media into their LifeStone and tell their story together." />
                  </div>
                </div>
                <div className='col-12 col-sm-6'>
                  <div>
                    <WhyChooseUs icon={<ImageFill />} heading="We're Free!" bodyTxt="We know losing a loved one can be costly. We don't want their legacy preservation to burden you, which is why we've worked hard to bring you a free app while maintaining a dedicated and respectful platform to remembering those who have passed." />
                  </div>
                </div>
                <div className='col-12 col-sm-6'>
                  <div>
                    <WhyChooseUs icon={<ImageFill />} heading="Built-in admin controls" bodyTxt="We know your loved ones legacy means everything to you. We've built in the ability for you to approve content from other users before it gets posted to their LifeStone." />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Our App */}
      <div className='customMarginBottom'>
        <OurApp />
      </div>
      {/* Recommendations */}
      <div className="customContainer customMarginBottom">
        <h1 className='primaryHeading text-center storyHeading mb-3 mb-xl-4'>What Our Users Say
        </h1>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-auto col-sm-6 col-md-auto col-lg-4 col-xl' key="001">
            <Recommendations />
          </div>
          <div className='col-auto col-sm-6 col-md-auto col-lg-4 col-xl' key="002">
            <Recommendations />
          </div>
          <div className='col-auto col-sm-6 col-md-auto col-lg-4 col-xl' key="003">
            <Recommendations />
          </div>
          <div className='col-auto col-sm-6 col-md-auto col-lg-4 col-xl' key="004">
            <Recommendations />
          </div>
        </div>
      </div>
      {/* Contact Us */}
      <div className='contactUs customMarginBottom'>
        <div className='customeContainer overlay overflow-hidden'>
          <div className='row g-0 align-items-center justify-content-center my-4 my-xl-5 mx-auto contactFormWrapper'>
            <div className='col-12 text-center'>
              <h1 className='primaryHeading text-white'>Contact Us</h1>
            </div>
            <div className='col-12 overfolow-hidden'>
              <form className="row g-3">
                <div className="col-12">
                  {/* add name and value feilds when integrating */}
                  <input type="text" className="subEmail text-white" placeholder="Enter Name" aria-label="name" name='full name' />
                </div>
                <div className="col-12">
                  {/* add name and value feilds when integrating */}
                  <input type="email" className="subEmail text-white" placeholder="Enter Email" aria-label="email" name='email' required />
                </div>
                <div className="col-12">
                  {/* add name and value feilds when integrating */}
                  <textarea rows='10' cols='50' placeholder='Enter Your Message' name='contact message' aria-label='contact message' className='contactMessage'>
                  </textarea>
                </div>
                <div className='col-12'>
                  <label htmlFor="newsLettersSub" className='newsFormControl' >
                    <input name='newsletters' type='checkbox' id='newsLettersSub' className='newsLettersSub' />
                    Sign up for our email list for updates, promotions, and more.</label>
                </div>
              </form>
              <div className='text-center mt-4 mt-xl-5'>
                <button className='btnBase btnPrimary msgSendBtn'>
                  Send Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Subscribe */}
      <div className='subscribeWrapper'>
        <div className='customContainer overflow-hidden'>
          <div className='row g-2 justify-content-center align-items-center '>
            <div className='col-12 col-lg-3 col-xl-2 text-center text-lg-start'>
              <h2 className='secondaryHeading fw-bold'>Subscribe</h2>
            </div>
            <div className='col-12 col-lg-6 col-xl-8'>
              <input type='email' placeholder='Enter email here' className='subEmail' />
            </div>
            <div className='col-12 col-lg-3 col-xl-2 text-center text-lg-end mt-4 pt-2 pt-lg-0 mt-lg-0'>
              <button className='subSignUpBtn'>Sign Up</button>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default HomeScreen