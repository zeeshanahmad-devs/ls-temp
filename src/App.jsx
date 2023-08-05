// REACT
import React from "react";
// REACT ROUTER
import { Route, Routes } from "react-router-dom";
import Cookies from "js-cookie";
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
import PrivateRoutes from "./Components/PrivateRoutes";
// PRIVATE
import GeneralProfile from "./Pages/Dashboard/Users/GeneralProfile";
import LifeStones from "./Pages/Dashboard/Users/LifeStones";
import PetLIfestone from "./Pages/Dashboard/Users/PetLIfestone";
import UnderReviewScreen from "./Pages/Dashboard/DashboardComponents/UnderReviewScreen";
import PersonLifestone from "./Pages/Dashboard/Users/PersonLifestone";
import ExploreLifestones from "./Pages/Dashboard/Users/ExploreLifestones";
import SuggestedLifestones from "./Pages/Dashboard/Users/SuggestedLifestones";
import BlogsAndStories from "./Pages/Dashboard/Users/BlogsAndStories";
import Events from "./Pages/Dashboard/Users/Events";


// console.log("role is ", Cookies.get("role"))


function App() {

  let role = Cookies.get("Email");
  // sessionStorage.getItem("Email")
  console.log(role, " role variable")

  return (
    <Routes>
      <Route path="/" exact element={<HomeScreen />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/about-us" element={<About />} />
      <Route path="/comming-soon" element={<CommingSoon />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/login" element={<SignIn />} />
      <Route path="/register" element={<Register />} />
      <Route path="/recover-password" element={<PasswordRecovery />} />
      <Route path="/enter-code" element={<EnterCode />} />
      <Route path="/enter-password" ect element={<NewPassword />} />
      {/* PROTECTED */}
      <Route element={<PrivateRoutes role={role} />}>
        <Route path="/general-profile" element={<GeneralProfile />} />
        <Route path="/lifestones" element={<LifeStones />} />
        <Route path="/pet-lifestone" element={<PetLIfestone />} />
        <Route path="/under-review" element={<UnderReviewScreen />} />
        <Route path="/person-lifestone" element={<PersonLifestone />} />
        <Route path="/explore-lifestones" element={<ExploreLifestones />} />
        <Route path="/suggested-lifestones" element={<SuggestedLifestones />} />
        <Route path="/blogs-and-stories" element={<BlogsAndStories />} />
        <Route path="/events" element={<Events />} />
      </Route>
    </Routes>
  )
}

export default App;
