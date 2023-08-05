// REACT
import React from "react";
// COMPONENTS
import DomImages from "../Components/UI/DomImages";
import HeaderImages from "../Components/UI/HeaderImages";
import data from "../Data/accordion.json";
import Footer from "../Layouts/Footer/Footer";
import NavBar from "../Layouts/Header/NavBar";
import OurTeam from "../Layouts/Sliders/OurTeam";
import FAQs from "../Layouts/UI/FAQs";
import OurApp from "../Layouts/UI/OurApp";
// IMAGES
import innovation from "../Assets/img/Innovation.png";
import aboutUsBg from "../Assets/img/aboutUsBg.jpg";
import album from "../Assets/img/album.jpg";
import cVector from "../Assets/img/collabVector.png";
import collaboration from "../Assets/img/collaboration.png";
import imporovement from "../Assets/img/continuousImprovement.png";
import dogCollar from "../Assets/img/dog-collar.jpg";
import domImage from "../Assets/img/domImage3.jpg";
import empathy from "../Assets/img/empathy.png";
import eVector from "../Assets/img/empathyVector.png";
import familyDinner from "../Assets/img/familyDinner.jpg";
import friends from "../Assets/img/friends.jpg";
import honorGuards from "../Assets/img/honorGuards.jpg";
import impVector from "../Assets/img/impVector.png";
import iVector from "../Assets/img/innoVector.png";
import lestWeForget from "../Assets/img/lestWeForget.jpg";
import petCat from "../Assets/img/petCat.jpg";
import photoWall from "../Assets/img/photoWall.jpg";
import solidersMemory from "../Assets/img/solidersMemory.jpg";
import transparency from "../Assets/img/transparency.png";
import tVector from "../Assets/img/transparencyVec.png";

// COMPONENT FUNCTION
const About = () => {
  return (
    <div>
      {/* Navbar */}
      <div>
        <NavBar selectedNav="aboutUs" />
      </div>
      {/* Header Image */}
      <div>
        <HeaderImages imgSrc={aboutUsBg} headerText="who we are" />
      </div>
      {/* Our Story */}
      <div className="customContainer customMarginBottom">
        <div className="row g-2 justify-content-center align-items-center">
          <section className="col-12 text-center">
            <h1 className="primaryHeading">Our Story</h1>
            <p className="paragraphNormal col-12 col-xl-9 mx-xl-auto mt-3 mt-xl-4">
              I first met Hazel when my parents brought her home as a puppy.
              Over the next 15 years, we created a lifetime of memories
              together. When she sadly crossed the rainbow bridge, my sister
              sent me a photo of Hazel's urn. Looking at this monument that was
              supposed to represent Hazel's life, it dawned on me that her
              lasting monument couldn't show me what she looked like or what her
              bark sounded like. So many of those memories were scattered across
              phones and cumbersome to interact with. Moving forward, I wanted
              her monument to truly express her spirit through the lens of all
              the people she touched.
            </p>
            <button className="btnBase btnPrimary mt-3 mt-xl-4">
              Get Started Now
            </button>
          </section>
        </div>
      </div>
      {/* Photo Grid */}
      <div className="customMarginBottom">
        <div className="row g-0 justify-content-center align-items-center">
          <div className="wallImg">
            <img src={friends} alt="" />
          </div>
          <div className="wallImg">
            <img src={album} alt="" />
          </div>
          <div className="wallImg">
            <img src={photoWall} alt="" />
          </div>
          <div className="wallImg">
            <img src={familyDinner} alt="" />
          </div>
          <div className="wallImg">
            <img src={solidersMemory} alt="" />
          </div>
          <div className="wallImg">
            <img src={honorGuards} alt="" />
          </div>
          <div className="wallImg">
            <img src={lestWeForget} alt="" />
          </div>
          <div className="wallImg">
            <img src={dogCollar} alt="" />
          </div>
        </div>
      </div>
      {/* Our Values */}
      <div className="customMarginBottom ourValuesWrapper overflow-hidden">
        <h1 className="primaryHeading text-center">
          Our <span>Values</span>
        </h1>
        {/* empathy */}
        <div className="row g-3 justify-content-center justify-content-md-between align-items-start align-items-md-center mt-4 mt-xl-5 p-xl-3 py-3">
          <div className="col-md-5 col-12 col-sm-auto valuesGradientPrimary">
            <img src={empathy} alt="empathy" />
            <img
              src={eVector}
              alt="empathy"
              className="d-md-none valueVectors"
            />
          </div>
          <div className="col-md-6 col-sm col-12 valuesText">
            <div className="valueRowContainer">
              <h2 className="secondaryHeading fw-bold">
                Empathy and Compassion
              </h2>
              <p className="paragraphNormal">
                We understand the emotional pain of losing a loved one. Our aim
                is to provide a compassionate and supportive environment that
                enables individuals to preserve their loved one's legacy with
                dignity and respect.
              </p>
            </div>
          </div>
        </div>
        {/* collaboration */}
        <div className="row g-3 justify-content-center justify-content-md-between align-items-start align-items-md-center mt-4 mt-xl-5 p-xl-3 py-3">
          <div className="col-md-6 col-sm col-12 valuesText order-last order-md-first">
            <div className="valueRowContainer">
              <h2 className="secondaryHeading fw-bold">
                Empathy and Compassion
              </h2>
              <p className="paragraphNormal">
                We understand the emotional pain of losing a loved one. Our aim
                is to provide a compassionate and supportive environment that
                enables individuals to preserve their loved one's legacy with
                dignity and respect.
              </p>
            </div>
          </div>
          <div className="col-md-5 col-12 col-sm-auto valuesGradientSecondary order-first order-md-last">
            <img src={collaboration} alt="collaboration" />
            <img
              src={cVector}
              alt="collaboration"
              className="d-md-none valueVectors"
            />
          </div>
        </div>
        {/* innovation */}
        <div className="row g-3 justify-content-center justify-content-md-between align-items-start align-items-md-center mt-4 mt-xl-5 p-xl-3 py-3">
          <div className="col-md-5 col-12 col-sm-auto valuesGradientPrimary">
            <img src={innovation} alt="innovation" />
            <img
              src={iVector}
              alt="innovation"
              className="d-md-none valueVectors"
            />
          </div>
          <div className="col-md-6 col-sm col-12 valuesText">
            <div className="valueRowContainer">
              <h2 className="secondaryHeading fw-bold">Innovation</h2>
              <p className="paragraphNormal">
                Creating better experiences is what we do. We've made it our
                business to keep bringing the latest in technology to digital
                legacy preservation.
              </p>
            </div>
          </div>
        </div>
        {/* transparency */}
        <div className="row g-3 justify-content-center justify-content-md-between align-items-start align-items-md-center mt-4 mt-xl-5 p-xl-3 py-3">
          <div className="col-md-6 col-sm col-12 valuesText order-last order-md-first">
            <div className="valueRowContainer">
              <h2 className="secondaryHeading fw-bold">
                Transparency and Integrity
              </h2>
              <p className="paragraphNormal">
                We care about being open. By placing transparency and integrity
                at the core of what we do, we are committed to providing a
                secure and trustworthy platform that individuals can rely on.
              </p>
            </div>
          </div>
          <div className="col-md-5 col-12 col-sm-auto valuesGradientSecondary order-first order-md-last">
            <img src={transparency} alt="transparency" />
            <img
              src={tVector}
              alt="transparency"
              className="d-md-none valueVectors"
            />
          </div>
        </div>
        {/* improvement */}
        <div className="row g-3 justify-content-center justify-content-md-between align-items-start align-items-md-center mt-4 mt-xl-5 p-xl-3 py-3">
          <div className="col-md-5 col-12 col-sm-auto valuesGradientPrimary">
            <img src={imporovement} alt="improvement" />
            <img
              src={impVector}
              alt="imporvement"
              className="d-md-none valueVectors"
            />
          </div>
          <div className="col-md-6 col-sm col-12 valuesText">
            <div className="valueRowContainer">
              <h2 className="secondaryHeading fw-bold">
                Continuous Improvement
              </h2>
              <p className="paragraphNormal">
                If you don't like something, tell us. We'll work with you to fix
                it. We pride ourselves on providing a platform that evolves with
                the changing needs of our users.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Story as a History */}
      <div className="customMarginBottom overflow-hidden storyAsHistory customContainer">
        <div className="row g-3 justify-content-md-between justify-content-center justify-content-center align-items-center">
          <div className="col-12 col-md-5 col-xl-4 order-last order-md-first btnWatcher">
            <h1 className="primaryHeading">
              View &amp; Share Beautiful
              <span> Stories as a history</span>
            </h1>
            <p className="paragraphNormal">
              Begin collecting all memories which are scattered amongst
              different devices and people. Experience your loved ones life, the
              way they lived it, through everyones eyes.
            </p>
            <button className="btnBase btnPrimary mt-3 mt-xl-4">
              Get Started Now
            </button>
          </div>
          <div className="col-12 col-md-auto order-first order-md-last">
            {/* <div className='aboutPageDomImgWrapper'> */}
            <DomImages
              imageUrl={domImage}
              bubbleImg1={petCat}
              imgAlt="memories"
              bImg1Top="15%"
              bImg1left="-10%"
            />
          </div>
        </div>
      </div>
      {/* FAQs */}
      <div className="customContainer customMarginBottom">
        <FAQs data={data} />
      </div>
      {/* Our Team */}
      <div className="customContainer customMarginBottom">
        <div className="row g-0 justify-content-center align-items-center">
          <div className="col-12 col-md-10 col-lg-8">
            <OurTeam />
          </div>
        </div>
      </div>
      {/* Our App */}
      <div className="customMarginBottom">
        <OurApp />
      </div>
      {/* Footer */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default About;
