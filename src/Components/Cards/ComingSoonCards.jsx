import React from 'react'

const ComingSoonCards = ({ icon, heading, bodyTxt, handleClickCard }) => {


  return (
    <div className='csCardWrapper px-4 py-4 py-lg-5' onClick={handleClickCard}>
      <div className='row g-0 justiyf-cotent-center align-items-center'>
        <div className='co-12'>
          <div className='csCardHeader mb-4'>{icon}</div>
        </div>
        <div className='co-12'>
          <div className='csCardBody'>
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

export default ComingSoonCards