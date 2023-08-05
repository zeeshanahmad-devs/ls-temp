import React from "react";
import logo from "../Assets/img/brand.svg";
import facebook from "../Assets/img/facebook.svg";
import google from "../Assets/img/google.svg";
import SignInUpFooter from "../Layouts/Footer/SignInUpFooter";
import NavBar from "../Layouts/Header/NavBar";

const Register = () => {
  return (
    <div className="formsTopWrapper" style={{ height: "165vh" }}>
      {/* Navbar */}
      <div>
        <NavBar selectedNav="register" />
      </div>
      {/* Header */}
      <div className="registerLoginWrapper">
        <div className="registerLoginOverlay"></div>
        <div className="registerLoginBgImg"></div>
        <div className="formWrapper">
          <div className="formContainer border">
            <div className=" row g-0 justify-content-center">
              <section className="formHeader col-12">
                <img src={logo} alt="brand logo" />
                <h1 className="fromHeading">Let&apos;s get started</h1>
                <p>
                  Log in to your account so you can continue using our customer
                  experience.
                </p>
              </section>
              <form className="formFields col-12 overflow-hidden">
                <div className="row g-3 justify-content-center">
                  <div className="col-12 col-md-6 mb-3 mb-lg-4">
                    <label labelfor="firstName" className="form-label">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      placeholder="First Name"
                      className="form-control"
                    />
                  </div>
                  <div className="col-12 col-md-6 mb-3 mb-lg-4">
                    <label labelfor="lastName" className="form-label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      placeholder="Last Name"
                      className="form-control"
                    />
                  </div>
                  <div className="col-12 mb-3 mb-lg-4">
                    <label labelfor="loginEmail" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      id="loginEmail"
                      placeholder="Email"
                      className="form-control"
                    />
                  </div>
                  <div className="col-12 mb-3 mb-lg-4">
                    <label labelfor="loginPassword" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      id="loginPassword"
                      placeholder="●●●●●●●●"
                      className="form-control"
                    />
                  </div>
                  <div className="col-12 text-start mb-3">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      placeholder="remember me"
                      className="form-check-input"
                    />
                    <label
                      labelfor="rememberMe"
                      className="form-check-label ms-2"
                    >
                      Remember Me
                    </label>
                  </div>
                </div>
              </form>
              <div className="col-12">
                <button className="btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4">
                  Sign Up
                </button>
              </div>
              <div className="col-12 formOr">
                <p>or</p>
              </div>
              <div className="ssoBtn col-12 overflow-hiddne">
                <div className="row g-3 justify-content-between align-items-center">
                  <div className="col-12 col-sm-6">
                    <button className="btnBase">
                      <img src={google} alt="google icon" />
                      Google
                    </button>
                  </div>
                  <div className="col-12 col-sm-6">
                    <button className="btnBase">
                      <img src={facebook} alt="facebook icon" />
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
      <div className="signInUpFooterWrapper">
        <SignInUpFooter />
      </div>
    </div>
  );
};

export default Register;
