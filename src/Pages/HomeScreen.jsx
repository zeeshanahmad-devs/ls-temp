// REACT
import React from 'react';
// COMPONENTS
import Navbar from '../Layouts/Header/NavBar';
import DomImages from '../Components/UI/DomImages';
import OurApp from '../Layouts/UI/OurApp';
import Recommendations from '../Components/Cards/Recommendations';
import Footer from '../Layouts/Footer/Footer';
// IMAGES
import petDog from "../Assets/img/domImage3.jpg";
import playBtn from "../Assets/img/play-svgrepo-com.svg";
import videoIntro from "../Assets/videos/whyChooseUsVideo.mp4";
// ICONS

// COMPONENT FUNCTION
const HomeScreen = () => {

  // Handlers
  const handleClickPlayBtn = () => {
    console.log('Clicked!')
  }

  // Jsx
  return (
    <div>
      {/* Header */}
      <div className='customContainer'>
        <Navbar selectedNav="home" />
      </div>
      <div className='customMarginBottom'></div>
      {/* Story Behind LifeStone */}
      <div className='customContainer customMarginBottom'>
        <div className='row g-0 justify-content-center align-items-center'>
          <section className='col-12 text-center'>
            <h1 className='primaryHeading text-center storyHeading'>The Story Behind LifeStone
            </h1>
            <p className='paragraphNormal text-center storyText'>
              I first met Hazel when my parents brought her home as a puppy. Over the next 15 years, we created a lifetime of memories together. When she sadly crossed the rainbow bridge, my sister sent me a photo of Hazel's urn. Looking at this monument that was supposed to represent Hazel's life, it dawned on me that her lasting monument couldn't show me what she looked like or what her bark sounded like. So many of those memories were scattered across phones and cumbersome to interact with. Moving forward, I wanted her monument to truly express her spirit through the lens of all the people she touched.
            </p>
            <a href='/' className='storyLink'>Find Out More About Our Team</a>
          </section>
        </div>
      </div>
      {/* Features */}
      <div className='customContainer customMarginBottom'>
        <div className='row g-3 justify-content-center align-items-center'>
          <div className='col-md-5 align-self-start align-self-lg-center mb-4 mb-md-0'>

            <DomImages imageUrl={petDog} imgAlt="A pet dog with owner" />
          </div>
          <div className='col-md-7 featuresWrapper'>
            <h1 className='primaryHeading mb-3 mb-md-4 mb-xl-5'>Features</h1>
            <ul>
              <li>Mobile web application available on your phone anywhere, anytime. Coming soon to AppStore and Google Play</li>
              <li>No need to deface your loved one's monument with a QR code. Simply access their virtual legacy by using the power of image recognition technology to take a picture of their headstone, urn, military cross, or other final resting place. Can't visit in person? Don't sweat it. Just search our database and remember with others around the world.</li>
              <li>Bring together all the pictures and videos scattered across family, friends, and devices into one seamless life story.</li>
              <li>Built-in admin control over public content to give you the ease of mind that your loved one's memory will be safe in your hands.</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Why Choose Us */}
      <div className='chooseUsWrapper customMarginBottom'>
        <div className='customContainer'>
          <div className='row g-3 justify-content-center align-items-center'>
            <div className='col-6'>
              <section>
                <h1 className='primaryHeading'>Why <br /><span className=''>Choose Us?</span></h1>
                <p>Empathy and compassion is at the <br />core of what we do.</p>
              </section>
              <div className='videoIntroWrapper mt-5 border'>
                <div className='bgBlock'></div>
                <div className='videoWrapper'>
                  <video width="295" height="180" controls>
                    <source src={videoIntro} type='video/mp4' />
                  </video>
                </div>
                <div className='playBtn' onClick={handleClickPlayBtn}>
                  <img src={playBtn} alt='video play button' />
                </div>
              </div>
            </div>
            <div className='col-6'></div>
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
                  <label for="newsLettersSub" className='newsFormControl' >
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