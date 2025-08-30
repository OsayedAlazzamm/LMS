import Navbar from "../../components/sharedComponents/navbar/Navbar";
import Footer from "../../components/sharedComponents/footer/Footer";
import PageTitleSection from "../../components/sharedComponents/pageTitleSection/PageTitleSection";
import SignupMainSection from "../../components/sections/signupSections/signupMainSection/SignupMainSection";
function Signup(){
    return(
        <>
            <Navbar firstBtnText="Login" secondBtnText="Sign Up" />
            <PageTitleSection title="Student Registration"/>
            <SignupMainSection/>
            <Footer/>
        </>
    )
}

export default Signup;
