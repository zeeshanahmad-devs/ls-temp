import React from 'react';
// IMAGES
import phone from "../../Assets/img/ourApp-phone.svg";
import ourApp from "../../Assets/img/ourApp.svg";
import appStore from "../../Assets/img/apple-logo-svgrepo-com.svg";
import googlePlay from "../../Assets/img/google-play-svgrepo-com.svg";


// COMPONENT FUNCTION
const OurApp = () => {
  return (
    <>
      <div className='customContainer'>
        <div className='row g-3 justify-content-center justify-content-xl-between align-items-center position-relative mb-4 mb-md-0'>
          <div className='col-12 col-md-9 appFlow pe-md-4'>
            <h4 className='secondaryHeading fw-bold mb-5 ourAppHeading'>Our App</h4>
            <img src={ourApp} alt='app flow' />
          </div>
          <div className='col-3 d-none d-md-block'>
            <div className='appPhoneWrapper'>
              <img src={phone} alt='app display in phone' className='phoneImg' />
            </div>
          </div>
        </div>
      </div>
      <div className="appComingSoon py-3 py-md-5">
        {/* buttons */}
        <div className='customContainer'>
          <div className='row g-0'>
            <div className=' col-12 col-md-auto align-self-center text-center text-md-start'>
              <span className='paragraphBold text-white me-md-3'>Comming Soon to</span>
            </div>
            <div className='col-12 col-md-8'>
              <div className='storeBtn text-center text-md-start'>
                <button className='btnPrimary appStore mx-1 ms-sm-0 me-sm-1 me-lg-2 mb-2 mb-sm-0'>
                  <div className='row g-0 justify-content-center align-items-center'>
                    <img alt='app store logo' src={appStore} className='col-6' />
                    <div className='col-6'>
                      <div className='row g-0 justify-content-start align-items-center'>
                        <p className='paragraphBold col-12 mb-0'>Disponible Sur</p>
                        <p className='col-12 mb-0 paragraphNormal'>App Store</p>
                      </div>
                    </div>
                  </div>

                </button>
                <button className='btnPrimary appStore mx-1 me-sm-0 ms-sm-1 ms-lg-2 mt-2 mt-sm-0'>
                  <div className='row g-0 justify-content-center align-items-center'>
                    <img alt='app store logo' src={googlePlay} className='col-6' />
                    <div className='col-6'>
                      <div className='row g-0 justify-content-start align-items-center'>
                        <p className='paragraphBold col-12 mb-0'>Disponible Sur</p>
                        <p className='col-12 mb-0 paragraphNormal'>Google Play</p>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OurApp