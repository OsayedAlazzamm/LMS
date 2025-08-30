import Navbar from "../../components/sharedComponents/navbar/Navbar";
import Footer from "../../components/sharedComponents/footer/Footer";
import PageTitleSection from "../../components/sharedComponents/pageTitleSection/PageTitleSection";
import CoursesSection from "../../components/sections/coursesSections/coursesSection/CoursesSection";
function Courses(){
    return(
        <>
            <Navbar firstBtnText="Login" secondBtnText="Sign Up"/>
            <PageTitleSection title="Courses"/>
            <CoursesSection/>
            <Footer/>
        </>
    )
}

export default Courses;