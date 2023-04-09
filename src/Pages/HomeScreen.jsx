// REACT
import React from 'react';
// COMPONENTS
import Navbar from '../Layouts/Header/HeaderHome';

// COMPONENT FUNCTION
const HomeScreen = () => {

  // Jsx
  return (
    <div>
      {/* Header */}
      <div className='customContainer'>
        <Navbar selectedNav="home" />
      </div>
    </div>
  )
}

export default HomeScreen