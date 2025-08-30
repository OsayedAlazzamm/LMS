import "./StartLearningSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css";
import TopicCard from "../../../homeComponents/topicCard/TopicCard";
import businessTopicLogo from "../../../../assets/images/bussiness-topic-logo.svg";
import dataScienceTopicLogo from "../../../../assets/images/datascience-topic-logo.svg";
import digitalProgramTopicLogo from "../../../../assets/images/digitalprogram-topic-logo.svg";
import financeTopicLogo from "../../../../assets/images/finance-topic-logo.svg";
import modernPhysicsTopicLogo from "../../../../assets/images/modernphysics-topic-logo.svg";
import uiUxTopicLogo from "../../../../assets/images/ui-ux-topic-logo.svg";
function StartLearningSection(){
    return(
       <section className="start-learning-section-container">
            <div className="section-title">
                <h2>START LEARNING <span></span></h2>
                <p>Popular <span>Topics To Learn</span> From Today.</p>
            </div>
            <div className="topics-cards-section">
                <TopicCard imgSrc={businessTopicLogo} title={"Business"} numOfCourses={"1"}/>
                <TopicCard imgSrc={dataScienceTopicLogo} title={"Data Science"} numOfCourses={"1"}/>
                <TopicCard imgSrc={digitalProgramTopicLogo} title={"Digital Program"} numOfCourses={"2"}/>
                <TopicCard imgSrc={financeTopicLogo} title={"Finance"} numOfCourses={"2"}/>
                <TopicCard imgSrc={modernPhysicsTopicLogo} title={"Modern Physics"} numOfCourses={"3"}/>
                <TopicCard imgSrc={uiUxTopicLogo} title={"UI/UX Design"} numOfCourses={"3"}/>
            </div>
        </section>
    )
}

export default StartLearningSection;