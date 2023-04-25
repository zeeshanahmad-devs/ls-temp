// REACT
import React from 'react';
// COMPONENTS
import DomImages from '../../Components/UI/DomImages';
// SPLIDE SLIDER
import { Splide, SplideTrack, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
// IMAGES
import professional from "../../Assets/img/professionalGuy.jpg";
import manInWhite from "../../Assets/img/manInWhite.jpg";
import missLu from "../../Assets/img/missLu.jpg";

const OurTeam = () => {
  return (
    <div className='ourTeamContainer'>
      <section className='text-center'>
        <h1 className='primaryHeading'>Our Team</h1>
        <p className='paragraphNormal'>
          We are proud to say that our team at LifeStone is a diverse group of highly motivated individuals.
        </p>
      </section>
      <div className='teamSliderWrapper'>
        <Splide aria-label="our team" tag='section' options={{
          rewind: true,
          // autoplay: true,
          // type: 'loop',
          arrows: false,
          easing: "linear",
          gap: "1rem"
        }}>
          {/* <div className="our-team-slider-wrapper"> */}
          {/* <SplideTrack> */}
          <SplideSlide>
            <div className='sliderSlideImg'>
              <DomImages imageUrl={professional} imgAlt="shan rashid" />
            </div>
            <div className='sliderSlideText mt-3 mt-lg-4'>
              <p className='paragraphNormal text-center'>
                <span>Founder and CEO,</span> Shaan Rashid, has been in many industries. His career began in the culinary arts, then transitioned to music production and event management to tackle a new challenge in the creative world. Now he lives in Silicon Valley and is pursuing his vision of LifeStone.
              </p>
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideImg'>
              <DomImages imageUrl={manInWhite} imgAlt="co-founder" />
            </div>
            <div className='sliderSlideText mt-3 mt-lg-4'>
              <p className='paragraphNormal text-center'>
                <span>Founder and CEO,</span> Shaan Rashid, has been in many industries. His career began in the culinary arts, then transitioned to music production and event management to tackle a new challenge in the creative world. Now he lives in Silicon Valley and is pursuing his vision of LifeStone.
              </p>
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideImg'>
              <DomImages imageUrl={missLu} imgAlt="slider image 3" />
            </div>
            <div className='sliderSlideText mt-3 mt-lg-4'>
              <p className='paragraphNormal text-center'>
                <span>Founder and CEO,</span> Shaan Rashid, has been in many industries. His career began in the culinary arts, then transitioned to music production and event management to tackle a new challenge in the creative world. Now he lives in Silicon Valley and is pursuing his vision of LifeStone.
              </p>
            </div>
          </SplideSlide>
          {/* </SplideTrack> */}

          {/* <div className="splide__arrows" /> */}
          {/* </div> */}
        </Splide>
      </div>
    </div>
  )
}

export default OurTeam