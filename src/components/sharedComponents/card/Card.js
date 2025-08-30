import "./Card.css"
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
function Card({title="test",text}){
    return(
        <div className="card">
            <h3>{title}</h3>
            <p>{text}</p>
            <Link to="/courses"><span>EXPLORE COURSES <FaArrowRight/></span></Link>
        </div>
    )
}

export default Card;