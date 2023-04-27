import React from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';

const EnterCode = () => {
  // States
  const navigate = useNavigate();

  // Handlers
  const handleClickLogin = () => navigate('/enter-password')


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
                <h1 className='fromHeading'>Enter Code</h1>
                <p>Submit your code here</p>
              </section>
              <form className='formFields col-12 customMarginBottom'>
                <div className='row g-0 justify-content-center'>
                  <div className='col-12'>
                    <label labelfor="recoveryCode" className='form-label'>Code</label>
                    <input type='number' id='recoveryCode' placeholder='Code' className='form-control' />
                    <p className='paragraphNormal'>Lorem ipsum dolor sit amet consectetur. Tincidunt pellentesque feugiat cras </p>
                  </div>
                </div>
              </form>
              <div className='col-12'>
                <button className='btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4' onClick={handleClickLogin}>
                  Submit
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

export default EnterCode