import React, { useState } from "react";
import { Link } from "react-router-dom";
// SPLIDE SLIDER
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
// COMPONENTS
import ComingSoonCards from "../Components/Cards/ComingSoonCards";
import CommingSoonCardDetails from "../Components/Modals/CommingSoonCardDetails";
import DomImages from "../Components/UI/DomImages";
import HeaderImages from "../Components/UI/HeaderImages";
import Footer from "../Layouts/Footer/Footer";
import NavBar from "../Layouts/Header/NavBar";
import RecomSlider from "../Layouts/Sliders/RecomSlider";
// ICONS
import { BookmarkHeartFill, ChatSquareDots, Grid } from "react-bootstrap-icons";
// IMAGES
import aboutUs from "../Assets/img/aboutUsBg.jpg";
import domImage1 from "../Assets/img/domImage1.jpg";
import domImage3 from "../Assets/img/domImage3.jpg";
import familyDinner from "../Assets/img/familyDinner.jpg";
import domImage2 from "../Assets/img/oldPerson.jpg";
import petCat from "../Assets/img/petCat.jpg";
import tanDog from "../Assets/img/tanDog.jpg";

const CommingSoon = () => {
  const [overlay, setOverlay] = useState(false);
  const [modal, setModal] = useState(false);

  // Handlers
  const handleClickCard = () => {
    console.log("clicked!");
    setOverlay(!overlay);
    setModal(!modal);
  };

  if (overlay) console.log("overlay:", overlay);

  // Jsx
  return (
    <div className="commingSoonContainer">
      <div
        className={overlay ? "commingSoonBackdrop" : "d-none"}
        onClick={handleClickCard}
      ></div>
      <div>
        <NavBar selectedNav="comingSoon" />
      </div>
      {/* Header Image */}
      <div className="commingSoonHeaderWrapper">
        <HeaderImages
          imgSrc={tanDog}
          headerText="Discover what&#39;s around the corner"
          btnText="let&#39;s Start"
        />
        <div className="customContainer commingSoonInfoWrapper customMarginBottom">
          <div className="overflow-hidden">
            <div className="row g-3 justify-content-center align-items-center ">
              <div className="col-12">
                <div className="recomSliderContainer">
                  <div className="recomSliderWrapper commingSoonSliderWrapper">
                    <Splide
                      aria-label="recommendations"
                      tag="section"
                      options={{
                        arrows: false,
                        easing: "linear",
                        gap: "1rem",
                        pagination: false,
                        perPage: 3,
                        start: 0,
                        perMove: 1,
                        focus: 0,
                        mediaQuery: "max",
                        breakpoints: {
                          1400: {
                            perPage: 3,
                          },
                          992: {
                            perPage: 2,
                            gap: "32px",
                            rewind: true,
                            autoplay: true,
                            type: "loop",
                          },
                          768: {
                            perPage: 1,
                            gap: "96px",
                            start: 0,
                            focus: 0,
                          },
                          575: {
                            perPage: 1,
                            gap: "5px",
                          },
                        },
                      }}
                    >
                      <SplideSlide>
                        <div className="sliderSlideCard">
                          <ComingSoonCards
                            icon={<BookmarkHeartFill />}
                            heading="SelfStone"
                            bodyTxt="We're excited to tell you what's next! LifeStone is bringing you the ability to shape your digital legacy by creating your very own SelfStone."
                            handleClickCard={handleClickCard}
                          />
                        </div>
                      </SplideSlide>
                      <SplideSlide>
                        <div className="sliderSlideCard">
                          <ComingSoonCards
                            icon={<ChatSquareDots />}
                            heading="Family Pond"
                            bodyTxt="Start building our your heritage right from our Family Pond feature. Invite family members to join and start mapping out your family history together."
                          />
                        </div>
                      </SplideSlide>
                      <SplideSlide>
                        <div className="sliderSlideCard">
                          <ComingSoonCards
                            icon={<Grid />}
                            heading="AppStore & GooglePlay"
                            bodyTxt="Our WebApp still works on your phone. We're working hard to bring you the iOS and Android version - be the first to find out by creating your LifeStone account today."
                          />
                        </div>
                      </SplideSlide>
                    </Splide>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* DOM Images */}
      <div className="pt-5 customMarginBottom">
        <div className="customMarginBottom customContainer overflow-hidden csDomImgWrapper mt-3 mt-md-5 pt-3 pt-md-5">
          {/* personal lifestone */}
          <div className="row g-3 justify-content-md-between justify-content-center justify-content-center align-items-center customMarginBottom">
            <div className="col-12 col-md-auto">
              <DomImages
                imageUrl={domImage2}
                bubbleImg1={petCat}
                bubbleImg2={tanDog}
                bImg2Top="8%"
                bImg2left="70%"
                imgAlt="memories"
                bImg1Top="90%"
                bImg1left="7%"
              />
            </div>
            <div className="col-12 col-md-5 col-xl-4 btnWatcher my-5 my-md-3 pt-4 pt-sm-0">
              <h1 className="primaryHeading">
                Start building your <span>personal LifeStone</span>
              </h1>
              <p className="paragraphNormal">
                Start shaping your own legacy. Upload milestone dates and
                events, your favorite charities, family documents, and all your
                multimedia to start preserving your history.
              </p>
              <button className="btnBase btnBlack mt-3 mt-xl-4">
                Get Started Now
              </button>
            </div>
          </div>
          {/* family pond */}
          <div className="row g-3 justify-content-md-between justify-content-center justify-content-center align-items-center  mt-md-5 pt-2 pt-md-5 customMarginBottom">
            <div className="col-12 col-md-5 col-xl-4 order-last order-md-first btnWatcher my-4 my-md-3 pt-4 pt-sm-0">
              <h1 className="primaryHeading">Family Pond</h1>
              <p className="paragraphNormal">
                Invite your family to LifeStone to start planting family roots
                in your Family Pond! Discover special moments or find new family
                in your lineage. With Family Pond, you can build your legacy
                with SelfStone for future generations to experience. <br />
              </p>
              <p>
                <Link to="/" className="text-decoration-none">
                  Stay tuned for more details!
                </Link>
              </p>
              <button className="btnBase btnPrimary mt-3 mt-xl-4">
                Get Started Now
              </button>
            </div>
            <div className="col-12 col-md-auto order-first order-md-last">
              {/* <div className='aboutPageDomImgWrapper'> */}
              <DomImages
                imageUrl={domImage1}
                bubbleImg1={aboutUs}
                imgAlt="memories"
                bImg1Top="15%"
                bImg1left="-10%"
              />
            </div>
          </div>
          {/* features */}
          <div className="row g-3 justify-content-md-between justify-content-center justify-content-center align-items-center customMarginBottom mt-md-5 pt-2 pt-md-5 ">
            <div className="col-12 col-md-auto">
              <DomImages
                imageUrl={domImage3}
                bubbleImg2={familyDinner}
                bImg2Top="8%"
                bImg2left="70%"
                imgAlt="memories"
              />
            </div>
            <div className="col-12 col-md-5 col-xl-4 btnWatcher my-4 my-md-3 pt-4 pt-sm-0">
              <h1 className="primaryHeading">
                Other LifeStone Features <span>Coming Soon</span>
              </h1>
              <ul className="lifeStoneFeatures">
                <li>
                  Blog function to allow you to connect with others and discuss
                  your thoughts
                </li>
                <li>
                  Family Pond to allow you to build your family tree in a more
                  interactive and informative way
                </li>
                <li>
                  Pet Marketplace to connect you with pet services and
                  merchandise to find you the best deals in your area
                </li>
                <li>Coming soon to AppleStore and Google Play</li>
              </ul>
              <button className="btnBase btnBlack mt-3 mt-xl-4">
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Register Today */}
      <div className="registerNowWrapper customMarginBottom px-3 py-4 px-xl-4 py-xl-5">
        <div className="customContainer py-4 py-xl-5">
          <section className="text-center customContainer">
            <h1 className="primaryHeading">That&apos;s not all!</h1>
            <p className="paragraphNormal">
              Our team is working tirelessly to bring you new and innovative
              ways of managing legacies. We've got many other features on their
              way - and we'd like to know what you need! Register today and let
              us know how we can make LifeStone work for you.
            </p>
            <p className="paragraphNormal">
              Register today to get priority notice for our new feature
              releases!
            </p>
            <button className="btnBase btnPrimary">Register Now</button>
          </section>
        </div>
      </div>
      {/* Cards */}
      <div className="customContainer customMarginBottom pt-3 pt-lg-4 pt-xl-5">
        <div className="overflow-hidden">
          <div className="row g-5 justify-content-center justify-content-xl-between align-items-center">
            <div className="col-12 col-md-6 col-lg-4">
              <ComingSoonCards
                icon={<BookmarkHeartFill />}
                heading="SelfStone"
                bodyTxt="We're excited to tell you what's next! LifeStone is bringing you the ability to shape your digital legacy by creating your very own SelfStone."
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <ComingSoonCards
                icon={<ChatSquareDots />}
                heading="Family Pond"
                bodyTxt="Start building our your heritage right from our Family Pond feature. Invite family members to join and start mapping out your family history together."
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <div className="sliderSlideCard">
                <ComingSoonCards
                  icon={<Grid />}
                  heading="AppStore & GooglePlay"
                  bodyTxt="Our WebApp still works on your phone. We're working hard to bring you the iOS and Android version - be the first to find out by creating your LifeStone account today."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Recommendations */}
      <div className="customContainer customMarginBottom pt-3 pt-lg-4 pt-xl-5">
        <h1 className="primaryHeading text-center storyHeading mb-3 mb-xl-4">
          What Our Users Say
        </h1>
        <div className="overflow-hidden">
          <div className="row g-3 justify-content-center align-items-center">
            <div className="col-12">
              <RecomSlider />
            </div>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
      {/* Modal */}
      {modal ? <CommingSoonCardDetails /> : null}
    </div>
  );
};

export default CommingSoon;
