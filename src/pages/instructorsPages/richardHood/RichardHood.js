import InstructorPageTitleSection from "../../../components/sections/instructorPageSections/instructorPageTitleSection/InstructorPageTitleSeciton";
import Navbar from "../../../components/sharedComponents/navbar/Navbar";
import Footer from "../../../components/sharedComponents/footer/Footer";

function RichardHood(){
    return(
        <>
            <Navbar firstBtnText="Login" secondBtnText={"Sign Up"}/>
            <InstructorPageTitleSection instructorName="Richard Hood"/>
            <Footer/>
        </>
    )
}

export default RichardHood;