import Navbar from "../../components/sharedComponents/navbar/Navbar";
import Footer from "../../components/sharedComponents/footer/Footer";
import HeroSection from "../../components/sections/homeSections/heroSection/HeroSection";
import StartLearningSection from "../../components/sections/homeSections/startLearningSection/StartLearningSection";
import LearnNewSkillsSection from "../../components/sharedComponents/learnNewSkillsSection/LearnNewSkillsSection";
import PopularCoursesSection from "../../components/sections/homeSections/popularCoursesSection/PopularCoursesSection";
import SomeFunFactsSection from "../../components/sharedComponents/someFunFactsSection/SomeFunFactsSection";
import VideoSection from "../../components/sections/homeSections/videoSection/VideoSection";
import TrustedCompanySection from "../../components/sharedComponents/trustedCompanySection/TrustedCompanySection";
import BestPlatformSection from "../../components/sections/homeSections/bestPlatformSection/BestPlatformSection";
import ChoosePlanSection from "../../components/sections/homeSections/choosePlanSection/ChoosePlanSection";
import NewsSection from "../../components/sections/homeSections/newsSection/NewsSection";
function Home(){
    return(
        <>  
           
            <Navbar firstBtnText={"Contact"} secondBtnText={"Account"}/>
            <HeroSection/>
            <StartLearningSection/>
            <LearnNewSkillsSection/>
            <PopularCoursesSection/>
            <SomeFunFactsSection/>
            <VideoSection/>
            <TrustedCompanySection/>
            <BestPlatformSection/>
            <ChoosePlanSection/>
            <NewsSection/>
            <Footer/>
            
        </>
    )
}

export default Home;