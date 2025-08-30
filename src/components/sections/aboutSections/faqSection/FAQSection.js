import "./FAQSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css";
import image from "../../../../assets/images/faq-section-image.png"
import FAQAccordion from "../../../aboutComponents/faqAccordion/FAQAccordion";
function FAQSection(){
    return(
        <section className="faq-section-container">
            <div className="section-title">
                <h2>FREQUENTLY ASKED QUESTIONS <span></span></h2>
                <p>General <span>Questions</span></p>
            </div>
            <div className="faq-section-content">
                <div className="questions-container">
                    <FAQAccordion/>
                </div>
                <img src={image} alt="FAQ image"/>
            </div>
        </section>
    )
}

export default FAQSection;