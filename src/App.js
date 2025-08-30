import {Route, Routes} from "react-router-dom";
import './App.css';
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Courses from "./pages/courses/Courses"
import Contact from "./pages/contact/Contact";
import Login from "./pages/login/Login";
import ForgotPassword from "./pages/login/forgotPassword/ForgotPassword";
import Signup from "./pages/signup/Signup";
import DanielMiller from "./pages/instructorsPages/danielMiller/DanielMiller";
import MasumBillah from "./pages/instructorsPages/masumBillah/MasumBillah";
import KennethRenteria from "./pages/instructorsPages/kennethRenteria/KennethRenteria";
import RichardHood from "./pages/instructorsPages/richardHood/RichardHood";
import ScrollToTopButton from "./components/sharedComponents/scrollToTopButton/ScrollToTopButton";

function App() {
  return (
    <>      
      <ScrollToTopButton/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Courses" element={<Courses/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/ForgotPassword" element={<ForgotPassword/>}/>
        <Route path="/Account" element={<Login/>}/>
        <Route path="/Sign Up" element={<Signup/>}/>
        <Route path="/Daniel Miller" element={<DanielMiller/>}/>
        <Route path="/Masum Billah" element={<MasumBillah/>}/>
        <Route path="/Kenneth Renteria" element={<KennethRenteria/>}/>
        <Route path="/Richard Hood" element={<RichardHood/>}/>
      </Routes>
    
    </>
  );
}

export default App;
