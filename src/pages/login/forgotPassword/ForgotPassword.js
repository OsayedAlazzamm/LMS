import "./ForgotPassword.css";
import Navbar from "../../../components/sharedComponents/navbar/Navbar";
import Footer from "../../../components/sharedComponents/footer/Footer";
import ForgotPasswordSection from "../../../components/sections/loginSections/forgotPasswordSection/ForgotPasswordSection";
function ForgotPassword(){
    return(
        <>  
            <Navbar firstBtnText="Login" secondBtnText="Sign up"/>
            <ForgotPasswordSection/>
            <Footer/>
        </>
    )
}

export default ForgotPassword;