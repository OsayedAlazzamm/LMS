import "./ContactInfoSection.css";
import { CiMap } from "react-icons/ci";
import { TfiMobile } from "react-icons/tfi";
import { LuMail } from "react-icons/lu";

function ContactInfoSection(){
    return(
        <section className="contact-info-section-container">

            <div>
                <i><CiMap/></i>
                <h4>Our Location</h4>
                <p>3481 Melrose Place, Beverly Hills<br/>CA 90210</p>
            </div>
            
            <div className="phone">
                <i><TfiMobile/></i>
                <h4>Telephone</h4>
                <p>(+1) 517 397 7100<br/>(+1) 411 315 8138</p>
            </div>

            <div>
                <i><LuMail/></i>
                <h4>Send Email</h4>
                <p>Info@example.com<br/>admin@example.com</p>
            </div>

        </section>
    )
}

export default ContactInfoSection;