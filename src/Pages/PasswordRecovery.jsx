import React from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';

const PasswordRecovery = () => {
  // States
  const navigate = useNavigate();

  // Handlers
  const handleClickLogin = () => navigate('/enter-code')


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
                <h1 className='fromHeading'>Password recovery</h1>
                <p>Submit your email to get code</p>
              </section>
              <form className='formFields col-12 customMarginBottom'>
                <div className='row g-0 justify-content-center'>
                  <div className='col-12'>
                    <label labelfor="loginEmail" className='form-label'>Email</label>
                    <input type='email' id='loginEmail' placeholder='Email' className='form-control' />
                    <p className='paragraphNormal'>After submitting your email , please check your Email Id to get verification verifications code.</p>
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

export default PasswordRecovery