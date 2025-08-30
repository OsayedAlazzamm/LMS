import "./Login.css"
import Navbar from "../../components/sharedComponents/navbar/Navbar";
import Footer from "../../components/sharedComponents/footer/Footer";
import LoginFormSection from "../../components/sections/loginSections/loginFormSection/LoginFormSection";
function Login(){
    return(
        <>
            <Navbar firstBtnText="Login" secondBtnText="Sign Up"/>
            <LoginFormSection/>
            <Footer/>
        </>
    )
}

export default Login;