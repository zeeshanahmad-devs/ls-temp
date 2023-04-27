import React from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";
import { Link } from 'react-router-dom';
import google from "../Assets/img/google.svg";
import facebook from "../Assets/img/facebook.svg";
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';

const SignIn = () => {
  return (
    <div className='formsTopWrapper' style={{ height: "145vh" }}>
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
                <h1 className='fromHeading'>Sign in to your dashboard</h1>
                <p>Enter your email address and password to continue</p>
              </section>
              <form className='formFields col-12'>
                <div className='row g-0 justify-content-center'>
                  <div className='col-12 mb-3 mb-lg-4'>
                    <label labelfor="loginEmail" className='form-label'>Email</label>
                    <input type='email' id='loginEmail' placeholder='Email' className='form-control' />
                  </div>
                  <div className='col-12 mb-3 mb-lg-4'>
                    <label labelfor="loginPassword" className='form-label'>Password</label>
                    <input type='password' id='loginPassword' placeholder='●●●●●●●●' className='form-control' />
                  </div>
                  <div className='col-12 text-end mb-3'>
                    <Link to='/recover-password' className='forgotPassword'>Forgot Password?</Link>
                  </div>
                </div>
              </form>
              <div className='col-12'>
                <button className='btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4'>
                  Sign In
                </button>
              </div>
              <div className='col-12 formOr'>
                <p>
                  or
                </p>
              </div>
              <div className='ssoBtn col-12 overflow-hiddne'>
                <div className='row g-3 justify-content-between align-items-center'>
                  <div className='col-12 col-sm-6'>
                    <button className='btnBase'>
                      <img src={google} alt='google icon' />
                      Google
                    </button>
                  </div>
                  <div className='col-12 col-sm-6'>
                    <button className='btnBase'>
                      <img src={facebook} alt='facebook icon' />
                      Facebook
                    </button>
                  </div>
                </div>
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

export default SignIn