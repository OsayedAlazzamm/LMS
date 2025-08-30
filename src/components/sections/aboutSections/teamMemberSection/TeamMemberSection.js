import "./TeamMemberSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css";
import { instructors } from "./instructorsInfo/InstructorsInfo";
import { courses } from "../../coursesSections/coursesInfo/CoursesInfo";
import InstructorCard from "../../../aboutComponents/instructorCard/InstructorCard";

function TeamMemberSection(){

    
    return(
        <section className="team-member-section-container">
            <div className="section-title">
                <h2>TEAM MEMBER <span></span></h2>
                <p>Our Expert <span>Instructors</span></p>
            </div>

            <div className="instructors-cards">
                {instructors.map((instructor) => {
                    const numOfCourses = courses.reduce((acc,course) => {
                         return course.instructorId === instructor.id ? acc + 1 : acc;}
                        ,0)
                        return (
                            <InstructorCard 
                            key={instructor.id}
                            imageSrc={instructor.image} 
                            name={instructor.name} 
                            position={instructor.position} 
                            numOfCourses={numOfCourses}/>
                        )
                    })}
               
            </div>

        </section>
    )
}

export default TeamMemberSection;