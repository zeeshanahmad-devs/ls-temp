import React from 'react';
import { Link } from 'react-router-dom';


const SignInUpFooter = () => {
  return (
    <div className='signInUpFooterContainer'>
      <div className='row g-0 justify-content-center align-items-center'>
        <div className='col-auto text-center'>
          <ul>
            <li>
              <Link to="/" className='signInUpFooterLink'>
                Privacy &amp; Terms
              </Link>
            </li>
            <li>
              <Link to="/" className='signInUpFooterLink'>
                Legal
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className='signInUpFooterLink'>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default SignInUpFooter