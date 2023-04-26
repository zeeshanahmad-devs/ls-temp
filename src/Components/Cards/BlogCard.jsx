import React from 'react';
// IMAGES
import verifiedTick from "../../Assets/img/verified-tick.svg";

const BlogCard = ({ src, heading, bodyText, avatar, name, verified, date, featured }) => {
  return (
    <div className='blogCardContainer ' style={{ backgroundImage: `url(${src})` }}>
      <div className='blogCardBackdrop'></div>
      <div className='blogCardWrapper row g-0'>

        {/* Card Header */}
        <div className='blogCardHeader col-12'>
          {featured !== undefined ?
            <h6>Featured</h6> : null
          }
        </div>
        {/* Card Body */}
        <div className='col-12'>
          <div className='blogCardBody'>
            <h3>{heading}</h3>
            {
              bodyText !== undefined ?
                <p>
                  {bodyText}
                </p> : null
            }
          </div>

          {/* Card Footer */}
          <div className='blogCardFooter col-12'>
            <div className='row g-0 justify-content-between align-items-center w-100'>
              <div className='col overflow-hidden align-self-center'>
                <div className='row g-3 align-items-center'>
                  <div className='col-auto align-self-center'>
                    <img alt='writer avatar' className='rounded-circle shadow profileAvatar' src={avatar} />
                  </div>
                  <div className='col-auto align-self-center'>
                    <p className='profileHeading ps-1'>{name}</p>
                    {verified !== undefined ? (
                      <figcaption className="figure-caption">
                        <img src={verifiedTick} alt='verified tick' /><span> Verified writer</span>
                      </figcaption>
                    ) : null
                    }
                  </div>
                </div>
              </div>
              <div className='col-auto blogCardFooterDate align-self-end'>
                <h5>{date}</h5>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default BlogCard