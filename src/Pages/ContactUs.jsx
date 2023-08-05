// REACT
import React from "react";
// COMPONENTS
import Footer from "../Layouts/Footer/Footer";
import NavBar from "../Layouts/Header/NavBar";
import FAQs from "../Layouts/UI/FAQs";
// IMAGES
import contactHeaderImg from "../Assets/img/graveyard.jpg";
// DATA
import faqData from "../Data/accordion.json";
// ICONS
import {
  Envelope,
  Facebook,
  GeoAlt,
  Instagram,
  Linkedin,
  Telephone,
  Twitter,
} from "react-bootstrap-icons";
import { Link } from "react-router-dom";

const ContactUs = () => {
  return (
    <div>
      {/* Navbar */}
      <div className="">
        <NavBar selectedNav="contactUs" />
      </div>
      {/* Header */}
      <div
        className="contactHeaderWrapper customMarginBottom"
        style={{ backgroundImage: `url(${contactHeaderImg})` }}
      >
        <div className="row g-2 justify-content-center align-items-center">
          <section className="col-12">
            <h1 className="primaryHeading text-white text-center">
              Do you have questions?
            </h1>
            <p className="paragraphBold text-white text-center">Contact Us</p>
          </section>
          <div className="col-12">
            <div className="customContainer">
              <div className="contactUsFormWrapper">
                <div className="row g-3 justify-content-center align-items-center">
                  <div className="col-12 col-md-6 col-xl-7 col-xxl-6 contactFormFields">
                    <div className="row g-3 justify-content-center align-items-center">
                      <form className="w-100">
                        {/* name */}
                        <div className="col-12 mb-3">
                          <label
                            labelFor="contactUsName"
                            className="form-label"
                          >
                            Enter Name
                          </label>
                          <input
                            id="contactUsName"
                            type="text"
                            className="form-control"
                            name="name"
                          />
                        </div>
                        {/* email */}
                        <div className="col-12 mb-3">
                          <label labelFor="inputEmail4" className="form-label">
                            Email
                          </label>
                          <input
                            type="email"
                            className="form-control"
                            id="inputEmail4"
                            name="email"
                          />
                        </div>
                        {/* message */}
                        <div className="col-12 contactUsMsg">
                          <label for="contactUsPageMsg" className="form-label">
                            Leave Note
                          </label>
                          <textarea
                            rows="7"
                            cols="50"
                            name="contact message"
                            aria-label="contact message"
                            className="contactMessage form-control bg-white"
                            id="contactUsPageMsg"
                          ></textarea>
                        </div>
                      </form>
                      <div className="row">
                        <div className="col-12 text-center">
                          <button className="btnBase btnPrimary">
                            Contact Us
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-xl-5 col-xxl-6 contactUsDetails ps-md-5 ps-xxl-5">
                    <section>
                      <h3 className="">
                        <span>Need a Consultation? </span> Contact us
                      </h3>
                      {/* <p className='text-white'>The platform allows for an unlimited number of stakeholders or users to be added, enabling effective communication and collaboration across teams and projects.</p> */}
                    </section>
                    <div className="contactSocialLinks">
                      <ul className="socialLinks row g-2 justify-content-center justify-content-xl-start mx-auto mx-md-0">
                        <li className="col-3">
                          <a
                            href="https://www.facebook.com"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Facebook />
                          </a>
                        </li>
                        <li className="col-3">
                          <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Instagram />
                          </a>
                        </li>
                        <li className="col-3">
                          <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Linkedin />
                          </a>
                        </li>
                        <li className="col-3">
                          <a
                            href="https://www.twitter.com/"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Twitter />
                          </a>
                        </li>
                      </ul>
                      <ul className="contactUsCTABtn">
                        <li>
                          <span className="me-3 text-white">
                            <Telephone />
                          </span>
                          <Link to="/">+92 123 4567 890</Link>
                        </li>
                        <li>
                          <span className="me-3 text-white">
                            <Envelope />
                          </span>
                          <Link to="/">Sign Up</Link>
                        </li>
                        <li>
                          <span className="me-3 text-white">
                            <GeoAlt />
                          </span>
                          <Link to="/">Sign In</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FAQs */}
      <div className="customContainer">
        <FAQs data={faqData} />
      </div>
      {/* History In Making */}
      <div className="customMarginBottom customContainer">
        <div className="row g-0 justify-content-center align-items-center">
          <div className="col-12 col-lg-8 col-xl-6">
            <section className="historyInMaking">
              <h1 className="primaryHeading text-center">
                <span>History </span>in the making
              </h1>
              <p className="paragraphNormal text-center">
                When you create a LifeStone, you're preserving a piece of
                history for future generations to explore. Help bring life to
                your heritage by building your Family Pond - and find out more
                about your own family legacy.
              </p>
            </section>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ContactUs;
