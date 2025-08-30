import "./NewsSectionCard.css";
import { FaArrowRight } from "react-icons/fa6";
import { useFadeInOnScroll } from "../../customHooks/useFadeInOnScroll";

function NewsSectionCard({imageSrc="",month,day,year,topic,description}){

    const [eleRef,isVisible] = useFadeInOnScroll(0.2)
    const thereIsImage = imageSrc === "" ? "no-image" : ""
    return(
        <div ref={eleRef} className={`news-section-card-container ${isVisible? "fade-in" : ""}`}>
            <img src={imageSrc} alt="course image" className={thereIsImage}/>
            <span>{month} {day}, {year} | <a href="#">{topic}</a></span>
            <h2><a href="#">{description}</a></h2>
            <a href="#"><span>READ MORE <FaArrowRight/></span></a>
        </div>
    )
}

export default NewsSectionCard;