import "./BestPlatformSection.css"
import image from "../../../../assets/images/best-platform-image.png"
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useFadeInOnScroll } from "../../../customHooks/useFadeInOnScroll";
function BestPlatformSection(){
    const [eleRef,isVisible] = useFadeInOnScroll(0.3);
    return(
        <section ref={eleRef} className={`platform-section-container ${isVisible?"fade-in" :""}`}>
            <div className="platform-section-description">
                <h4>Best Online Learning Platform</h4>
                <h2>One Platfrom & Many <span>Courses</span> For You</h2>
                <p>From blogs to emails to ad copies, auto-generate catchy, original, and high-converting copies in popular tones languages.</p>
                <ul>
                    <li><span>✓</span>9/10 Average Satisfaction Rate</li>
                    <li><span>✓</span>96% Completitation Rate</li>
                    <li><span>✓</span>Friendly Environment & Expert Teacher</li>
                </ul>
                <Link to="/courses"><span>EXPLORE OUR COURSES <FaArrowRight/></span></Link>
            </div>
            <div className="platform-section-image">
                <img src={image} alt="platform image"/>
            </div>
        </section>
    )
}

export default BestPlatformSection;