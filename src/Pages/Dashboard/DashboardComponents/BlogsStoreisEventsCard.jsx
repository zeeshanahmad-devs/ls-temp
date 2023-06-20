import React from 'react';
// IMAGES
import dogo1 from "../../../Assets/img/dogo3.jpg";


// COMPONENT FUNCTION
const BlogsStoreisEventsCard = () => {
  return (
    <div className='bseCardWrapper'>
      <div className='row g-3 justify-content-center align-items-between'>
        {/* Image */}
        <div className='col-12 col-sm-auto align-self-start'>
          <div className='bseHeaderImg'>
            <img src={dogo1} alt='blog thumbnail' />
          </div>
        </div>
        {/* Body */}
        <div className='col-12 col-sm align-self-start'>
          <div className='bseContentWrapper row g-0 justify-content-center align-items-center'>
            <div className='col-12 align-self-start'>
              <h4 className='tertiaryHeading normalText'>
                Pets love
              </h4>
            </div>
            <div className='col-12 align-self-center'>
              <p className='paragraphDescription'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the printing and typesetting industry. Lorem Ipsum has been the ...</p>
            </div>
            <div className='col-12 align-self-end'>
              <div className='bseCardDate'>
                <p className=' mb-0 primaryText fw-bold'>24 Dec, 2020</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogsStoreisEventsCard