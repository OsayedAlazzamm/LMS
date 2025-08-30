import "./InstructorCard.css";
import { CiFileOn } from "react-icons/ci";
import { IoPersonOutline } from "react-icons/io5";
import { RiFacebookFill } from "react-icons/ri";
import { TiSocialTwitter } from "react-icons/ti";
import { FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useFadeInOnScroll } from "../../customHooks/useFadeInOnScroll";

function InstructorCard({imageSrc, name, position, numOfCourses="??", numOfStudents="??"}){

    const [eleRef,isVisible] = useFadeInOnScroll(0.2);

    return(
        <div ref={eleRef} className={`instructor-card-container ${isVisible ? "fade-in" : ""}`}>
            <div className="image">
                <img src={imageSrc} alt="instructor image"/>
                <div className="social-media-accounts">
                    <a href="https://www.facebook.com" target="_blank"><RiFacebookFill/></a>
                    <a href="https://www.x.com" target="_blank"><TiSocialTwitter/></a>
                    <a href="https://www.linkedin.com" target="_blank"><FaLinkedinIn/></a>
                </div>
            </div>

            <div className="instructor-card-description">
                <Link to={`/${name}`}>{name}</Link>
                <span>{position}</span>
            </div>

            <div className="instructor-card-info">
                <span><i><CiFileOn/></i> {numOfCourses} Courses</span>
                <span><i><IoPersonOutline/></i> {numOfStudents} Students</span>
            </div>
        </div>
    )
}

export default InstructorCard;