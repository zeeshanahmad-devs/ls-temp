// REACT
import React from "react";
// REACT ROUTER
import { Route, Routes } from "react-router-dom";
// COMPONENTS
import HomeScreen from "./Pages/HomeScreen";
import ContactUs from "./Pages/ContactUs";
import About from "./Pages/About";
import CommingSoon from "./Pages/CommingSoon";
import Blogs from "./Pages/Blogs";
import SignIn from "./Pages/SignIn";
import Register from "./Pages/Register";
import PasswordRecovery from "./Pages/PasswordRecovery";
import EnterCode from "./Pages/EnterCode";
import NewPassword from "./Pages/NewPassword";
// DASHBOARD
import GeneralProfile from "./Pages/Dashboard/Users/GeneralProfile";
import LifeStones from "./Pages/Dashboard/Users/LifeStones";
import PetLIfestone from "./Pages/Dashboard/Users/PetLIfestone";
import UnderReviewScreen from "./Pages/Dashboard/DashboardComponents/UnderReviewScreen";
import PersonLifestone from "./Pages/Dashboard/Users/PersonLifestone";
import ExploreLifestones from "./Pages/Dashboard/Users/ExploreLifestones";
import SuggestedLifestones from "./Pages/Dashboard/Users/SuggestedLifestones";
import BlogsAndStories from "./Pages/Dashboard/Users/BlogsAndStories";
import Events from "./Pages/Dashboard/Users/Events";



function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/contact-us" exact element={<ContactUs />} />
      <Route path="/about-us" exact element={<About />} />
      <Route path="/comming-soon" exact element={<CommingSoon />} />
      <Route path="/blogs" exact element={<Blogs />} />
      <Route path="/login" exact element={<SignIn />} />
      <Route path="/register" exact element={<Register />} />
      <Route path="/recover-password" exact element={<PasswordRecovery />} />
      <Route path="/enter-code" exact element={<EnterCode />} />
      <Route path="/enter-password" exact element={<NewPassword />} />
      {/* DASHBOARD */}
      <Route path="/general-profile" exact element={<GeneralProfile />} />
      <Route path="/lifestones" exact element={<LifeStones />} />
      <Route path="/pet-lifestone" exact element={<PetLIfestone />} />
      <Route path="/under-review" exact element={<UnderReviewScreen />} />
      <Route path="/person-lifestone" exact element={<PersonLifestone />} />
      <Route path="/explore-lifestones" exact element={<ExploreLifestones />} />
      <Route path="/suggested-lifestones" exact element={<SuggestedLifestones />} />
      <Route path="/blogs-and-stories" exact element={<BlogsAndStories />} />
      <Route path="/events" exact element={<Events />} />
    </Routes>
  )
}

export default App;
