// REACT
import React from 'react';
// COMPONENTS
import Navbar from '../Layouts/Header/HeaderHome';
import Footer from '../Layouts/Footer/Footer';

// COMPONENT FUNCTION
const HomeScreen = () => {

  // Jsx
  return (
    <div>
      {/* Header */}
      <div className='customContainer'>
        <Navbar selectedNav="home" />
      </div>
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default HomeScreen