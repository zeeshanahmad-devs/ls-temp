// REACT
import React from "react";
// COMPONENTS
import BlogCard from "../Components/Cards/BlogCard";
import BlogTabs from "../Components/Tabs/BlogTabs";
import HeaderImages from "../Components/UI/HeaderImages";
import Footer from "../Layouts/Footer/Footer";
import NavBar from "../Layouts/Header/NavBar";
import OurApp from "../Layouts/UI/OurApp";
// IMAGES
import domImage from "../Assets/img/domImage1.jpg";
import domImage2 from "../Assets/img/domImage2.jpg";
import domImage3 from "../Assets/img/domImage3.jpg";
import graveyard from "../Assets/img/graveyard-and-church.jpg";
import guards from "../Assets/img/honorGuards.jpg";
import missLu from "../Assets/img/missLu.jpg";
import soliders from "../Assets/img/solidersMemory.jpg";
import tanDog from "../Assets/img/tanDog.jpg";
import verifiedTick from "../Assets/img/verified-tick.svg";

const Blogs = () => {
  return (
    <div>
      {/* Navbar */}
      <div className="overflow-hidden">
        <NavBar selectedNav="blogs" />
        {/* <NavBar selectedNav="blogs" /> */}
        <div onClick={() => console.log("lower pointer event")}></div>
      </div>
      {/* Header */}
      <div className="blogHeaderContent">
        <div className="customMarginBottom">
          <HeaderImages
            imgSrc={graveyard}
            headerText="Blogs and News"
            headerDescription="Stay up to date with what's going on in your community"
          />
        </div>
        {/* Featured */}
        <div className="featuredArticleContainer">
          <div className="featuredArticle customMarginBottom pb-3 pb-lg-4 pb-xl-5">
            <div className="customContainer">
              <div className="row g-0 justify-content-center align-items-center">
                <div className="col-12 col-md-6">
                  <img
                    src={tanDog}
                    alt="tan dog"
                    className="featuredArticleCover"
                  />
                </div>
                <div className="col-12 col-md-6">
                  <div className="featuredArticleWrapper">
                    <div className="blogCardHeader col-12">
                      <h6>Featured</h6>
                    </div>
                    <h1>Lorem ipsum dolor sit amet consectetur. I</h1>
                    <p>
                      Lorem ipsum dolor sit amet consectetur. Viverra sem enim
                      nibh lectus lorem. Sed erat parturie{" "}
                    </p>
                    <div className="blogCardFooter col-12 mt-2 mt-md-3 mt-xl-5">
                      <div className="row g-0 justify-content-between align-items-center w-100">
                        <div className="col overflow-hidden align-self-center">
                          <div className="row g-3 align-items-center">
                            <div className="col-auto align-self-center">
                              <img
                                alt="writer avatar"
                                className="rounded-circle shadow profileAvatar"
                                src={missLu}
                              />
                            </div>
                            <div className="col-auto align-self-center">
                              <p className="profileHeading ps-1 text-dark">
                                Miss Lu
                              </p>
                              <figcaption className="figure-caption">
                                <img src={verifiedTick} alt="verified tick" />
                                <span className="text-dark">
                                  {" "}
                                  Verified writer
                                </span>
                              </figcaption>
                            </div>
                          </div>
                        </div>
                        <div className="col-auto blogCardFooterDate align-self-end">
                          <h5>April 26</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Popular Articles */}
      <div className="popularArticlesWrapper customMarginBottom customContainer blogsSpecialMarginTop">
        <section>
          <h1 className="primaryHeading">Popular Articles</h1>
          <p className="paragraphNormal blogArticles">
            We share common trends, strategies ideas, opinions, short & long
            stories from the team behind company.
          </p>
        </section>
        <BlogTabs />
      </div>
      {/* Recent Articles */}
      <div className="recentArticlesWrapper customContainer overflow-hidden customMarginBottom pt-lg-4 pt-xl-5">
        <section>
          <h1 className="primaryHeading">Recent Articles</h1>
          <p className="paragraphNormal blogArticles">
            Here&apos;s what we&apos;ve been up to recently.
          </p>
        </section>
        <div className="row g-3 justify-content-center justify-content-md-between align-items-center mt-3 mt-lg-4 mt-xl-5 py-4">
          <div className="col-12 col-md-6 col-lg-4">
            <BlogCard
              src={domImage}
              heading="Future of Work"
              bodyText="Majority of peole will work in jobs that don't exist today."
              name="Miss Lu"
              avatar={missLu}
              date="April 26"
              verified={true}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <BlogCard
              src={domImage2}
              heading="Future of Learning"
              bodyText="A constant ability to learn will be on the most crucial skills"
              name="Miss Lu"
              avatar={missLu}
              date="April 26"
              verified={true}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <BlogCard
              src={domImage3}
              heading="Future of Data"
              bodyText="Thanks to never-ending piles of data &amp; the amount of insight."
              name="Miss Lu"
              avatar={missLu}
              date="April 26"
              verified={true}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <BlogCard
              src={soliders}
              heading="Future of Work"
              bodyText="Majority of peole will work in jobs that don't exist today."
              name="Miss Lu"
              avatar={missLu}
              date="April 26"
              verified={true}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <BlogCard
              src={guards}
              heading="Future of Learning"
              bodyText="A constant ability to learn will be on the most crucial skills"
              name="Miss Lu"
              avatar={missLu}
              date="April 26"
              verified={true}
            />
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <BlogCard
              src={tanDog}
              heading="Future of Data"
              bodyText="Thanks to never-ending piles of data &amp; the amount of insight."
              name="Miss Lu"
              avatar={missLu}
              date="April 26"
              verified={true}
            />
          </div>
        </div>
      </div>
      {/* Our App */}
      <div className="customMarginBottom pt-3 pt-lg-4 pt-xl-5">
        <OurApp />
      </div>
      {/* Footer */}
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Blogs;
