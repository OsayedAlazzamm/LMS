import "./SignupMainSection.css";
import image from "../../../../assets/images/error-image.png";
import { Link } from "react-router-dom";
function SignupMainSection(){
    return(
        <section className="signup-main-section-container">
            <img src={image} alt="error"/>
            <h3>Oooh! Access Denied</h3>
            <p>You do not have access to this area of the application. Please refer to your system  administrator.</p>
            <Link to="/">Go To Home</Link>
        </section>

    )
}

export default SignupMainSection;