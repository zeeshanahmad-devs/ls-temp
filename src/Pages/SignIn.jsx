import React from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";

const SignIn = () => {
  return (
    <div>
      {/* Navbar */}
      <div>
        <NavBar />
      </div>
      {/* Header */}
      <div className='registerLoginWrapper'>
        <div className='registerLoginOverlay'></div>
        <div className='registerLoginBgImg'>
        </div>
        <div className='formWarpper'>
          <div className='formContainer border'>
            <div className=' row g-0 justify-content-center'>
              <section className='formHeader col-12'>
                <img src={logo} alt='brand logo' />
                <h1 className='fromHeading'>Sign in to your dashboard</h1>
                <p>Enter your email address and password to continue</p>
              </section>
              <div className='formFields'>
                <label labelFor="loginEmail">Email</label>
                <input type='email' id='loginEmail' placeholder='Email' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignIn