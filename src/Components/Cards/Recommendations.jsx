// REACT
import React from 'react';
// IMAGES
import girlAvatar from "../../Assets/img/missLu.jpg";
import quote from "../../Assets/img/quote-new.svg";
// ICONS
import { StarFill } from 'react-bootstrap-icons';

const Recommendations = ({ starID }) => {
  return (
    <div className='RecomCard'>
      {/* Card Header */}
      <div className='row g-0 justify-content-center'>
        <div className='col-2 headerQuote align-self-start'>
          <img src={quote} alt='quote icon' />
        </div>
        <div className='col cardTitle align-self-end text-center'><p className='paragraphBold'>Capture and Share</p>
          <div className='starRating'>
            <StarFill />
            <StarFill />
            <StarFill />
            <StarFill />
            <StarFill />
          </div>
        </div>
      </div>
      {/* Card Body */}
      <div className='row g-0 justify-content-center align-items-center'>
        <div className='col-12'>
          <p className='paragraphNormal cardBodyText'> I am so grateful that LifeStone has provided this dedicated platform for me to use and share the love and joy my mom brought into everyone's life</p>
        </div>
      </div>
      {/* Card Footer */}
      <div className='row g-3 align-items-center  mt-3'>
        <div className='col-auto align-self-center'>
          <img alt='customer avatar' className='rounded-circle shadow profileAvatar' src={girlAvatar} />
        </div>
        <div className='col-auto align-self-center'>
          <p className='profileHeading'>Andy Grahshon</p>
          <figcaption className="figure-caption">Lahore Pakistan.</figcaption>
        </div>
      </div>
    </div>
  )
}

export default Recommendations