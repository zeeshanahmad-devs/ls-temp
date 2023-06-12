import React from 'react';
// COMPONENTS
import ProfileBanner from './ProfileBanner';
// ICONS
import { Image, GearFill } from 'react-bootstrap-icons';
// IMAGES
import srcImg from "../../../Assets/img/family.jpg";
import tanDog from "../../../Assets/img/tanDog.jpg";

const LifestoneBanner = () => {
  return (
    <div className='position-relative'>
      <ProfileBanner imgSrc={srcImg} height="140px" bannerDescription="" heading="" />
      <div className='petLsBannerPropsBox position-absolute'>
        <div className='petLsBannerSettings'>
          <GearFill />
        </div>
        <div className='petLsBannerImg'>
          <Image />
        </div>
      </div>
      <div className='petLsImgPropsBox position-absolute'>
        <div className='petLsImg position-relative'>
          <img src={tanDog} alt='tan dog' />
          <div className='petLsImgImg'>
            <Image />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LifestoneBanner