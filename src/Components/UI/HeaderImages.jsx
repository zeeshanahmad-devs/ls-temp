import React from 'react';
// LOGO
import logo from "../../Assets/img/logo.svg";


const HeaderImages = ({ imgSrc, headerText, btnText, headerDescription }) => {
  return (
    <div className='customMarginBottom'>
      <div className='heroSectionWrapper headerImg' style={{ backgroundImage: `url(${imgSrc})` }}>
        <div className='row  g-3 justify-content-center align-items-center w-100'>
          <div className='col-12 text-center'>
            <img src={logo} alt='Life Stone Logo' />
          </div>
          <div className='col-12 text-center'>
            <h1 className='primaryHeading headerImgTitle'>{headerText}</h1>
            {
              headerDescription !== undefined ?
                <p>
                  Sample text in the header image
                </p> : null
            }
          </div>
          {
            btnText !== undefined ? (
              <div className='col-12 text-center'>
                <button className='btnBase btnPrimary'>{btnText}</button>
              </div>
            ) : null
          }
        </div>
        <div className='headerImgOverlay'></div>
      </div>
    </div>
  )
}

export default HeaderImages