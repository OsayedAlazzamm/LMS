import "./PopularCoursesSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css"
import { Link } from "react-router-dom";
import { courses } from "../../coursesSections/coursesInfo/CoursesInfo";
import CourseCard from "../../../sharedComponents/courseCard/CoureseCard";
import Button from "../../../sharedComponents/button/Button";

function PopularCoursesSection(){
    return(
        <section className="popular-courses-section-container">

            <div className="section-title">
                <h2>POPULAR COURSES <span></span></h2>
                <p>Choose Our <span>Top Courses</span></p>
            </div>

            <div className="courses-cards-section">
                {courses.filter((course) => (course.id <= 6))
                .map((course) => {
                    console.log(course)
                        return(<CourseCard 
                        key={course.id}
                        imgSrc={course.imgSrc}
                        topic={course.topic}
                        text={course.text}
                        numOfLessons={course.numOfLessons}
                        numOfHours={course.numOfHours}
                        rate={course.rate}
                        level={course.level}
                        price={course.price}/>)
                    }
                    )}
                
            </div>

            <Link to="/courses"><Button text={"View All Courses"} type={"green"}/></Link>
        </section>
        
    )
}

export default PopularCoursesSection;