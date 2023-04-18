import React from 'react';

const WhyChooseUs = ({ icon, heading, bodyTxt }) => {
  return (
    <div className='chooseCardWrapper px-4 py-4 py-lg-5'>
      <div className='row g-0 justiyf-cotent-center align-items-center'>
        <div className='co-12'>
          <div className='chooseCardHeader mb-4'>{icon}</div>
        </div>
        <div className='co-12'>
          <div className='chooseCardBody'>
            <section>
              <h3>{heading}</h3>
              <p>{bodyTxt}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhyChooseUs