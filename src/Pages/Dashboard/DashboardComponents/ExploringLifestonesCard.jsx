import React from 'react';

const ExploringLifestonesCard = ({ headerBanner, headerImg, name, suggested }) => {
  return (
    <div className='xploreLsCardWrapper'>
      <div className='xploreLsCardHeader'>
        <div className='xploreLsCardHeaderBanner'>
          <img src={headerBanner} alt='explore lifestone banner' />
        </div>
        <div className='xploreLsCardHeaderImg'>
          <img src={headerImg} alt='explore lifestone profile' />
        </div>
      </div>
      <div className='xploreLsCardContent mt-4 pt-4'>
        <h3 className='quartenaryHeading text-center'>In loving memory of</h3>
        <p className='paragraphNormal primaryText text-center'>{name}</p>
      </div>
      {
        suggested ?
          <div className='xploreLsCardFooter'>
            <div className='row g-2 justify-content-center align-items-center'>
              <div className='col-12 '>
                <button className='btnBase primaryBg w-100 rounded-1 connect'>Connect</button>
              </div>
              {/* <div className='col-12 col-md-6'>
                <button className='btnBase w-100 rounded-1 ignore primaryText'>Ignore</button>
              </div> */}
            </div>
          </div>
          : null
      }
    </div>
  )
}

export default ExploringLifestonesCard;