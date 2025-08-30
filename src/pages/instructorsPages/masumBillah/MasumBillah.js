import InstructorPageTitleSection from "../../../components/sections/instructorPageSections/instructorPageTitleSection/InstructorPageTitleSeciton";
import Navbar from "../../../components/sharedComponents/navbar/Navbar";
import Footer from "../../../components/sharedComponents/footer/Footer";

function MasumBillah(){
    return(
        <>
            <Navbar firstBtnText="Login" secondBtnText={"Sign Up"}/>
            <InstructorPageTitleSection instructorName="Masum Billah"/>
            <Footer/>
        </>   
    )
}

export default MasumBillah;