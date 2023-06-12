import React, { useState } from 'react';
// IMAGES
import respectVector from "../../../Assets/img/respect-vector.svg";
// ICONS
import { Gear } from 'react-bootstrap-icons';
// COMPONENTS
import CardDetailModal from './CardDetailModal';

const TabsMemoryCard = ({ srcImg, underReview, respect, title, description }) => {
  // States
  const [openSettings, setOpenSettings] = useState(false);
  const [openMemoryCard, setOpenMemoryCard] = useState(false);

  // Handlers
  const handleOpenSettings = () => setOpenSettings(!openSettings)
  const handleMouseLeaveSettings = () => setOpenSettings(false)
  const handleOpenMemoryCard = () => setOpenMemoryCard(!openMemoryCard);

  // Jsx
  return (
    <div className='tabsMemoryCardWrapper' onClick={handleOpenMemoryCard}>
      {/* Header */}
      <div className='tabsMemoryCardHeader'>
        <img src={srcImg} alt="memory card header" className='memoryCardHeaderImg' />
        <div className='memoryCardHeaderOverlay'>
          <div className='row justify-content-between align-items-center'>
            <div className='col-auto align-self-start text-white'>
              {
                underReview ? <div className='memoryCardUnderReview'>Under review</div> : null
              }
            </div>
            <div className='col-6 align-self-start text-white text-end position-relative' onClick={e => e.stopPropagation()}>
              <div className='memoryCardSettings' onClick={handleOpenSettings} >
                <Gear />
              </div>
              <div className={openSettings ? "mCSettingsMenu" : "mCSettingsMenu d-none"} onMouseLeave={handleMouseLeaveSettings}>
                <ul>
                  <li>Edit</li>
                  <li>Unpublish</li>
                  <li>Clone</li>
                </ul>
              </div>
            </div>
            <div className='col-12 align-self-end text-white text-end'>
              {
                respect ? (
                  <div className='memoryCardRespect'>
                    <img src={respectVector} alt='respect vector' />
                    <span className='paragraphStandard ms-2 text-white'>{respect}</span>
                  </div>
                ) : null
              }
            </div>
          </div>
        </div>
      </div>
      {/* Body */}
      <div className='tabsMemoryCardBody mt-3 mt-md-4'>
        <section className='row g-0 justify-content-center align-items-center'>
          <div className='col-12'>
            <h5 className='fw-bold'>{title}</h5>
          </div>
          <div className='col-12'>
            <p className='paragraphStandard mb-0'>{description}</p>
          </div>
        </section>
      </div>
      <div className='tabsMemoryCardFooter'></div>
      <CardDetailModal showCard={openMemoryCard} cardHandler={handleOpenMemoryCard} srcImg={srcImg} respect={respect} title={title} description={description} />
    </div>
  )
}

export default TabsMemoryCard