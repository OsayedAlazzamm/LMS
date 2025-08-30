import "./NewsSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css";
import NewsSectionCard from "../../../homeComponents/newsSectionCard/NewsSectionCard";
import image1 from "../../../../assets/images/news-section-card-image1.jpg";
import image2 from "../../../../assets/images/news-section-card-image2.jpg";
function NewsSection(){
    return(
        <section className="news-section-container">
            <div className="section-title">
                <h2>NEWS <span></span></h2>
                <p>Our Latest Blog <span>Blogs</span></p>
            </div>
            <div className="news-section-cards">
                <NewsSectionCard imageSrc={image1} month="Jun" day="01" year="2024" topic="Technology" description="Professional Mobile Painting and Sculpting"/>
                <NewsSectionCard imageSrc={image2}month="May" day="29" year="2024" topic="Programming" description="Professional Ceramic Moudling for Beginner"/>
                <div className="cards-without-image">
                    <NewsSectionCard month="Jun" day="01" year="2024" topic="Technology" description="Professional Mobile Painting and Sculpting"/>
                    <NewsSectionCard month="May" day="29" year="2024" topic="Programming" description="Professional Ceramic Moudling for Beginner"/>
                </div>
            </div>
        </section>
    )
}

export default NewsSection;