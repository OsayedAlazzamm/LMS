import "./About.css"
import Navbar from "../../components/sharedComponents/navbar/Navbar";
import Footer from "../../components/sharedComponents/footer/Footer";
import PageTitleSection from "../../components/sharedComponents/pageTitleSection/PageTitleSection";
import FirstSectionCards from "../../components/sharedComponents/firstSectionCards/FirstSectionCards";
import LearnNewSkillsSection from "../../components/sharedComponents/learnNewSkillsSection/LearnNewSkillsSection";
import WhyChooseEdusionSection from "../../components/sections/aboutSections/whyChooseEdusionSection/WhyChooseEdusionSection";
import SomeFunFacts from "../../components/sharedComponents/someFunFactsSection/SomeFunFactsSection"
import TeamMemberSection from "../../components/sections/aboutSections/teamMemberSection/TeamMemberSection";
import FAQSection from "../../components/sections/aboutSections/faqSection/FAQSection";
import TrustedCompanySection from "../../components/sharedComponents/trustedCompanySection/TrustedCompanySection";
function About(){
    return(
        <>
            <Navbar firstBtnText={"Login"} secondBtnText={"Sign Up"}/>
            <PageTitleSection title="about us"/>
            <FirstSectionCards/>
            <LearnNewSkillsSection/>
            <WhyChooseEdusionSection/>
            <SomeFunFacts/>
            <TeamMemberSection/>
            <FAQSection/>
            <TrustedCompanySection/>
            <Footer/>
        </>
    )
}

export default About;
