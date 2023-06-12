import React from 'react';
// COMPONENTS
import CommentCard from './CommentCard';
// IMAGES
import respectToken from "../../../Assets/img/respect-vector.svg";
import tanDog from "../../../Assets/img/tanDog.jpg";
import dogo from "../../../Assets/img/image4.png";
import petCat from "../../../Assets/img/petCat.jpg";
// SPLIDE SLIDER
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';


// COMPONENT FUNCTION
const CardDetailModal = (props) => {
  // States

  // Handlers

  // Jsx
  return (
    <div className={`lsModal ${props.showCard ? 'showLsModal' : ''}`} onClick={props.cardHandler}>
      <div className='cardDetailModalContent' onClick={e => e.stopPropagation()}>
        {/* <div className='lsModalCloseBtn' onClick={props.cardHandler}>
          <XCircleFill />
        </div> */}
        {/* Header */}
        <div className='lsModalHeader'>
          {/* slider */}
          <Splide aria-label="lifestone modal header slider" tag='section' options={{
            rewind: true,
            autoplay: true,
            type: 'loop',
            arrows: false,
            easing: "linear",
            // gap: "1rem",
            perMove: 1,
            perPage: 1,

          }}>
            <SplideSlide>
              <div className='lsModalHeaderSlide'>
                <div className='lsModalHeaderSlideOverlay'>
                  <img src={respectToken} alt='no. of paid respect tokens' />
                  <p className='text-white paragraphNormal mb-0 ms-2  ms-sm-3'>21</p>
                </div>
                <img src={tanDog} alt='slide 1' />
              </div>
            </SplideSlide>
            <SplideSlide>
              <div className='lsModalHeaderSlide'>
                <div className='lsModalHeaderSlideOverlay'>
                  <img src={respectToken} alt='no. of paid respect tokens' />
                  <p className='text-white paragraphNormal mb-0 ms-2  ms-sm-3'>21</p>
                </div>
                <img src={petCat} alt='slide 2' />
              </div>
            </SplideSlide>
            <SplideSlide>
              <div className='lsModalHeaderSlide'>
                <div className='lsModalHeaderSlideOverlay'>
                  <img src={respectToken} alt='no. of paid respect tokens' />
                  <p className='text-white paragraphNormal mb-0 ms-2  ms-sm-3'>21</p>
                </div>
                <img src={dogo} alt='slide 3' />
              </div>
            </SplideSlide>
          </Splide>
          {/* Header content */}
          <div className='row g-0 justify-content-center align-items-center'>
            <div className='col-12 col-xl mb-xl-3'>
              <h3 className='tertiaryHeading fw-bold mb-xl-1 mb-0'>{props.title}</h3>
            </div>
            <div className='col-12 col-xl-auto'>
              <p className='paragraphStandard primaryText mb-xl-0'>12/22020</p>
            </div>
            <div className='col-12'>
              <p className='paragraphStandard'>Lorem ipsum dolor sit amet consectetur. Pretium amet ornare odio molestie nisl. In sit odio facilisi dui amet lectus in pulvinar leo. Blandit malesuada sed dolor enim proin. Pulvinar et leo vel sit rhoncus. Metus sodales nec consequat massa laoreet velit semper magnis.
                Orci sed sed egestas tortor pulvinar a senectus pretium diam. Pretium semper egestas risus id in leo pellentesque scelerisque nibh. Id platea posuere non gravida quam et ut. Platea viverra ultricies tempor dui maecenas nunc. Turpis enim non tellus sociis lectus porttitor risus. Enim quisque posuere integer eu velit.
              </p>
            </div>
          </div>
          <hr />
        </div>
        {/* Body */}
        <div className='lsModalBody'>
          {/* Write a comment */}
          <form className='row g-2 justify-content-center align-items-center'>
            <div className='col-12'>
              <label htmlFor='writeAComment'>Write a comment</label>
            </div>
            <div className='col-12 col-sm'>
              <input type='text' id='writeACommnet' name='writeAComment' className='w-100 rounded-1' placeholder='comment' />
            </div>
            <div className='col-12 col-sm-auto'>
              <button className='btnBase primaryBg rounded-1 w-100'>Post a comment</button>
            </div>
          </form>
          {/* Comments */}
          <div className=''>
            <CommentCard />
          </div>
          <div className='pb-3'>
            <CommentCard />
          </div>
          {/* <hr className='mt-4' /> */}
        </div>
        {/* Footer */}
        <div className='lsModalFooter'>
          <h5 className='fw-bold'>Pay your respects</h5>
          <div className='respectTokenBox border'>
            <img src={respectToken} alt='respect token' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardDetailModal