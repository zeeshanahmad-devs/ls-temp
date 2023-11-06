// REACT
import React from "react";
// REACT ROUTER
import Cookies from "js-cookie";
import { Route, Routes } from "react-router-dom";
// COMPONENTS
import PrivateRoutes from "./Components/PrivateRoutes";
import About from "./Pages/About";
import Blogs from "./Pages/Blogs";
import CommingSoon from "./Pages/CommingSoon";
import ContactUs from "./Pages/ContactUs";
import EnterCode from "./Pages/EnterCode";
import HomeScreen from "./Pages/HomeScreen";
import NewPassword from "./Pages/NewPassword";
import PasswordRecovery from "./Pages/PasswordRecovery";
import Register from "./Pages/Register";
import SignIn from "./Pages/SignIn";
// PRIVATE
import RoutesLayout from "./Components/RoutesLayout";
import useAuth from "./Hooks/useAuth";
import UnderReviewScreen from "./Pages/Dashboard/DashboardComponents/UnderReviewScreen";
import BlogsAndStories from "./Pages/Dashboard/Users/BlogsAndStories";
import Events from "./Pages/Dashboard/Users/Events";
import ExploreLifestones from "./Pages/Dashboard/Users/ExploreLifestones";
import GeneralProfile from "./Pages/Dashboard/Users/GeneralProfile";
import LifeStones from "./Pages/Dashboard/Users/LifeStones";
import PersonLifestone from "./Pages/Dashboard/Users/PersonLifestone";
import PetLIfestone from "./Pages/Dashboard/Users/PetLIfestone";
import SuggestedLifestones from "./Pages/Dashboard/Users/SuggestedLifestones";
import Missing from "./Pages/Missing";
import Admin from "./Pages/Dashboard/Admin";
import SearchListing from "./Pages/SearchListing";
import DetailPage from "./Pages/DetailPage";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const token = Cookies.get("Token");
  const { auth } = useAuth();
  console.log("auth token", auth.accessToken);
  console.log("token is ", Cookies.get("Token"));
  console.log("thumbnail ", Cookies.get("profilePicture"));

  return (
    <>
    <ToastContainer />
    <Routes>
      <Route path="/" element={<RoutesLayout />}>
        {/* Public Routes */}
        <Route path="/" element={<HomeScreen />} />
        <Route path="/list" element={<SearchListing />} />
        <Route path="/detail/:type/:id" element={<DetailPage />} />
        <Route path="contact-us" element={<ContactUs />} />
        <Route path="about-us" element={<About />} />
        <Route path="comming-soon" element={<CommingSoon />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="login" element={<SignIn />} />
        <Route path="register" element={<Register />} />
        <Route path="recover-password" element={<PasswordRecovery />} />
        <Route path="enter-code" element={<EnterCode />} />
        <Route path="enter-password" ect element={<NewPassword />} />

        {/* Private Routes */}
        <Route element={<PrivateRoutes token={token} />}>
          <Route path="/general-profile" element={<GeneralProfile />} />
          <Route path="/lifestones" element={<LifeStones />} />
          <Route path="/dashboard" element={<Admin />} />
          <Route path="/pet-lifestone" element={<PetLIfestone />} />
          <Route path="/under-review" element={<UnderReviewScreen />} />
          <Route path="/person-lifestone" element={<PersonLifestone />} />
          <Route path="/explore-lifestones" element={<ExploreLifestones />} />
          <Route
            path="/suggested-lifestones"
            element={<SuggestedLifestones />}
          />
          <Route path="/blogs-and-stories" element={<BlogsAndStories />} />
          <Route path="/events" element={<Events />} />
        </Route>

        {/* Catch All */}
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
    </>
    
  );
}

export default App;
