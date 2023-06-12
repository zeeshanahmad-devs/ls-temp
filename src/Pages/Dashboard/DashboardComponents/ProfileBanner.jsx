import React from 'react';
import { Camera, PlusCircleFill } from 'react-bootstrap-icons';

const ProfileBanner = ({ imgSrc, height, profileImg, handleChngBanner, handleChngProfileImg, heading, bannerDescription }) => {
  return (
    <div className='pBannerContainer'>
      <div className='profileImage col-12' style={{ backgroundImage: `url(${imgSrc})`, height: `${height}` }}>
        {handleChngBanner ? (
          <div className='pBannerBackdrop pBannerMutable' onClick={handleChngBanner}>
            <div className='text-white pBannerUploadBtn'>
              <Camera />
            </div>
          </div>
        ) : (
          <>
            <div className='pBannerBackdrop backdropBg'>
            </div>
            <section className='dBannerText'>
              <h3>{heading}</h3>
              <p>{bannerDescription}</p>
            </section>
          </>
        )}
      </div>
      {profileImg ? (
        <div className='profileImgWrapper'>
          <div className='genProfileImg' onClick={handleChngProfileImg}>
            <img src={profileImg} alt='profile' />
            <span>
              <PlusCircleFill />
            </span>
          </div>
        </div>
      ) : (
        <div className='position-relative'>

        </div>
      )}

    </div>
  )
}

export default ProfileBanner