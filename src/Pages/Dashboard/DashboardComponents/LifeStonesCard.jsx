import React from 'react';
import { Link } from 'react-router-dom';
import headerBg from "../../../Assets/img/sunsetAndTree.jpg";

const LifeStonesCard = ({ headerImg, lifestoneImg, title, description, access, lsLink }) => {
  return (
    <Link to={lsLink} className='text-decoration-none normalText dLsLinks'>
      <div className='lifeStoneCardWrapper' style={{marginBottom:'20px'}}>
        <div className='lsCardHeader' style={{ backgroundImage: `url(${headerImg ? headerImg : headerBg})` }}>
          <p>&#x2022; {access}</p>
          <div className='pImgBox'>{
            lifestoneImg ? 
            <img src={lifestoneImg} alt='profile' />
            : <h3 className='noImage'>{title.charAt(0).toUpperCase()}</h3>
          }
          </div>
        </div>
        <div className="lsCardBody">
          <section className='text-center'>
            <h3>{title}</h3>
            <p>{description}</p>
          </section>
        </div>
      </div>
    </Link>
  )
}

export default LifeStonesCard