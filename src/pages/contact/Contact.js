import PageTitleSection from "../../components/sharedComponents/pageTitleSection/PageTitleSection";
import Navbar from "../../components/sharedComponents/navbar/Navbar";
import Footer from "../../components/sharedComponents/footer/Footer";
import ContactInfoSection from "../../components/sections/contactSections/contactInfoSection/ContactInfoSection";
import ContactFormSection from "../../components/sections/contactSections/contactFormSection/ContactFormSection";
function Contact(){
    return(
        <>
            <Navbar firstBtnText="Login" secondBtnText="Sign Up"/>
            <PageTitleSection title="contact"/>
            <ContactInfoSection/>
            <ContactFormSection/>
            <Footer/>
        </>
    )
}

export default Contact;