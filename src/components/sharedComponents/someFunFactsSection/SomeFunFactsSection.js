import "./SomeFunFactsSection.css";
import "../../../sharedStyles/sectionTitle/SectionTitle.css";
import InfoCard from "../infoCard/InfoCard";
import image1 from "../../../assets/images/smile-face.png";
import image2 from "../../../assets/images/files.png";
import image3 from "../../../assets/images/headset.png";
import image4 from "../../../assets/images/person.png";

function SomeFunFactsSection(){
    return(
        <section className="fun-fact-section-container">

            <div className="section-title">
                <h2>SOME FUN FACT <span></span></h2>
                <p>Our Great <span>Achievement</span></p>
            </div>

            <div className="info-cards-section">
                <InfoCard imageSrc={image1} number={"854"} text={"Enrolled Students"}/>
                <InfoCard imageSrc={image2} number={"521"} text={"Academic Programs"}/>
                <InfoCard imageSrc={image3} number={"163"} text={"Winning Award"}/>
                <InfoCard imageSrc={image4} number={"93"} text={"Certified Students"}/>
            </div>

        </section>
    )
}

export default SomeFunFactsSection;