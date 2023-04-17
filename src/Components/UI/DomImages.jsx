import React from 'react';

const DomImages = ({ imageUrl, imgAlt }) => {
  return (
    <div className='domImageWrapper mx-auto mx-xl-0'>
      <img src={imageUrl} alt={imgAlt} />
    </div>
  )
}

export default DomImages