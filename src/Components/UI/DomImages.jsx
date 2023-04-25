import React from 'react';

const DomImages = ({ imageUrl, imgAlt, bubbleImg1, bImg1left, bImg1Top, bubbleImg2, bImg2left, bImg2Top, bubbeImg3, bImg3Top, bImg3left }) => {
  return (
    <div className='domImageWrapper mx-auto mx-xl-0'>
      <div className='domImgBubbles'>
        <div className='mainDomImgWrapper'>
          <img src={imageUrl} alt={imgAlt} />
        </div>
        {bubbleImg1 !== undefined ?
          (<div className='domBubbleImg' style={{ top: `${bImg1Top}`, left: `${bImg1left}` }}>
            <img src={bubbleImg1} alt='bubble' />
          </div>) : null
        }
        {
          bubbleImg2 !== undefined ? (
            <div className='domBubbleImg' style={{ top: `${bImg2Top}`, left: `${bImg2left}` }}>
              <img src={bubbleImg2} alt='bubble' />
            </div>
          ) : null
        }
      </div>
    </div>
  )
}

export default DomImages