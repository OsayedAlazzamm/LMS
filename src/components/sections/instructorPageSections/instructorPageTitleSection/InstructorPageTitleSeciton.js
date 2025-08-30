import "../../../../sharedStyles/instructorPage/InstructorPageTitleSection.css";
import { instructors } from "../../../sections/aboutSections/teamMemberSection/instructorsInfo/InstructorsInfo";
import { courses } from "../../../sections/coursesSections/coursesInfo/CoursesInfo";
import { RiFacebookFill } from "react-icons/ri";
import { TiSocialTwitter } from "react-icons/ti";
import { FaLinkedinIn } from "react-icons/fa";
import CourseCard from "../../../sharedComponents/courseCard/CoureseCard";

function InstructorPageTitleSection({instructorName}){

    const instructor = instructors.find((e) => e.name === instructorName);

    const numOfCourses = courses.reduce((acc,course) =>
         course.instructorId === instructor.id?acc + 1 : acc,0)
                                        
    return(
        <section className="instructor-page-title-section-container">
            <div className="bg-image">
                <img src={instructor.image} alt="instructor picture"/>
                <div className="instructor-info">
                    <h3>{`${instructor.name}`}</h3>
                    <span>{`${numOfCourses} Courses • ?? Students`}</span>
                </div>
                <div className="rate-and-social-media-links">
                    <a href="https://www.facebook.com" target="_balnk"><RiFacebookFill/></a>
                    <a href="https://www.x.com" target="_balnk"><TiSocialTwitter/></a>
                    <a href="https://www.linkedin.com" target="_balnk"><FaLinkedinIn/></a>
                </div>
            </div>
             <div className="biography-section">
                <h3>Biography</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sodales velit quis porttitor laoreet. Etiam vitae nulla a sapien blandit egestas ac ut erat. Proin a imperdiet lacus.</p>
            </div>
            <h3 className="instructor-courses-header">Courses</h3>
            <div className="instructor-courses-layout">
                {numOfCourses === 0 ? "No Courses Yet." :
                courses.filter((course) => course.instructorId === instructor.id)
                        .map((course) => 
                                    (<CourseCard 
                                    key={course.id}
                                    imgSrc={course.imgSrc}
                                    topic={course.topic}
                                    text={course.text}
                                    numOfLessons={course.numOfLessons}
                                    numOfHours={course.numOfHours}
                                    rate={course.rate}
                                    level={course.level}
                                    price={course.price}
                                    />))
                }                 
            </div>      
        </section>
    )
}

export default InstructorPageTitleSection;