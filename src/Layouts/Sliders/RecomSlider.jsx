import React from 'react';
// SPLIDE SLIDER
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
// COMPONENTS
import Recommendations from '../../Components/Cards/Recommendations';

const RecomSlider = () => {
  return (
    <div className='recomSliderContainer'>
      <div className='recomSliderWrapper'>
        <Splide aria-label="recommendations" tag='section' options={{
          rewind: true,
          autoplay: true,
          type: 'loop',
          arrows: false,
          easing: "linear",
          gap: "1rem",
          pagination: false,
          perPage: 4,
          start: 2,
          perMove: 1,
          focus: 1,
          mediaQuery: "max",
          breakpoints: {
            1400: {
              perPage: 3,
            },
            992: {
              perPage: 2,
              gap: "-32px",
            },
            880: {
              gap: "32px"
            },
            768: {
              gap: "60px",
              start: 0,
              focus: 0
            },
            575: {
              perPage: 1,
              gap: "5px"
            }
          }
        }}>
          <SplideSlide>
            <div className='sliderSlideCard'>
              <Recommendations />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideCard'>
              <Recommendations />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideCard'>
              <Recommendations />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideCard'>
              <Recommendations />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideCard'>
              <Recommendations />
            </div>
          </SplideSlide>
          <SplideSlide>
            <div className='sliderSlideCard'>
              <Recommendations />
            </div>
          </SplideSlide>
        </Splide>
      </div>
    </div>
  )
}

export default RecomSlider