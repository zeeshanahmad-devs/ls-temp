// REACT
import React from 'react';
// COMPONENTS
import Navbar from '../Layouts/Header/HeaderHome';
import Recommendations from '../Components/Cards/Recommendations';
import Footer from '../Layouts/Footer/Footer';

// COMPONENT FUNCTION
const HomeScreen = () => {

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
      {/* Recommendations */}
      <div className="customContainer customMarginBottom">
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