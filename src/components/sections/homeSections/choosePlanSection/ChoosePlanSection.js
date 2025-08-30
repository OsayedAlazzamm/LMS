import "./ChoosePlanSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css";
import PlanCard from "../../../homeComponents/planCard/PlanCard";

function ChoosePlanSection(){
    return(
        <section className="plan-section-container">
            <div className="section-title">
                 <h2>POPULAR COURSES <span></span></h2>
                <p>Choose Our <span>Top Courses</span></p>
            </div>
            <div className="plan-section-cards">
                <PlanCard price={0}/>
                <PlanCard price={29}/>
                <PlanCard price={49}/>
            </div>

            <div className="subscribe-to-our-newsletter-section">
                <h3>Subscripbe to our newsletter, We don't make any spam.</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elitsed eiusmod tempor enim minim</p>
                <div>
                    <input type="email" placeholder="Enter Your Email Address"/>
                    <button><i className="fa fa-paper-plane-o"/></button>
                </div>
            </div>
        </section>
    )
}

export default ChoosePlanSection;