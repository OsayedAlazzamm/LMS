import "./CourseCard.css";
import { useFadeInOnScroll } from "../../customHooks/useFadeInOnScroll";

function CourseCard({imgSrc,topic,text,numOfLessons,numOfHours,rate,level,price}){

   const[eleRef,isVisible] = useFadeInOnScroll(0.2);

    return(

        <div ref={eleRef} className={`course-card ${isVisible? "fade-in" : ""}`}>
            <div className="content">
                <div className="price">{`${price === 0? "Free" : `$${price}`}`}</div>
                <img src={imgSrc} alt="course image"/>
                <div className="description">
                    <a href="#">{topic}</a>
                    <h3><a href="#">{text}</a></h3>
                </div>
            </div>
            <div className="info">
                <span><i className="fa fa-file-text"/> {numOfLessons} Lessons</span>
                <span><i className="fa fa-clock-o"/> {numOfHours} Hours</span>
                <span><i className="fa fa-star"/> {rate}</span>
                <span><i className="fa fa-signal"/> {level}</span>
            </div>
        </div>
    )
}

export default CourseCard;