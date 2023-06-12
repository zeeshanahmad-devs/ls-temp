import React, { useState } from 'react';
import logoBlue from "../../../Assets/img/logo-blue.svg"
// COMPONENTS
import CreateLifestoneModal from './CreateLifestoneModal';


// COMPONENT FUNCTION
const NoMemoryCard = () => {
  // States
  const [openMemoryForm, setOpenMemoryForm] = useState(false);


  // Handlers
  const handleCreateMemory = () => setOpenMemoryForm(!openMemoryForm)



  // Jsx
  return (
    <div className='noMemoryCard'>
      <div className='noMemoryHeader'>
        <img src={logoBlue} alt='blue logo' />
      </div>
      <div className='noMemoryBody mt-2'>
        <h2 className='secondaryHeading fw-bold text-center'>No Memory Yet&#63;</h2>
        <p className='paragraphNormal text-center'>Create your first memory</p>
      </div>
      <div className='noMemoryFooter'>
        <button className='btnBase primaryBg rounded-1' onClick={handleCreateMemory}>Create Memory</button>
      </div>
      <CreateLifestoneModal show={openMemoryForm} modalHandler={handleCreateMemory} title="Create a memory" modalFor="createMemory" />
    </div>
  )
}

export default NoMemoryCard