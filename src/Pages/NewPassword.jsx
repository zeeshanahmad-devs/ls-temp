import React from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';

const NewPassword = () => {
  // States
  const navigate = useNavigate();

  // Handlers
  const handleClickLogin = () => navigate('/login');



  // Jsx
  return (
    <div className='formsTopWrapper' style={{ height: "135vh" }}>
      {/* Navbar */}
      <div>
        <NavBar />
      </div>
      {/* Header */}
      <div className='registerLoginWrapper'>
        <div className='registerLoginOverlay'></div>
        <div className='registerLoginBgImg'>
        </div>
        <div className='formWrapper'>
          <div className='formContainer border'>
            <div className=' row g-0 justify-content-center'>
              <section className='formHeader col-12'>
                <img src={logo} alt='brand logo' />
                <h1 className='fromHeading'>New Password</h1>
                <p>Enter your new password</p>
              </section>
              <form className='formFields col-12 customMarginBottom'>
                <div className='row g-0 justify-content-center'>
                  <div className='col-12 mb-3 mb-lg-4'>
                    <label labelfor="newPassword" className='form-label'>New Password</label>
                    <input type='password' id='newPassword' placeholder='Password' className='form-control' />
                  </div>
                  <div className='col-12'>
                    <label labelfor="passwordRetype" className='form-label'>Retype New Password</label>
                    <input type='password' id='passwordRetype' placeholder='Password' className='form-control' />
                  </div>
                </div>
              </form>
              <div className='col-12'>
                <button className='btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4' onClick={handleClickLogin}>
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className='signInUpFooterWrapper'>
        <SignInUpFooter />
      </div>
    </div>
  )
}

export default NewPassword