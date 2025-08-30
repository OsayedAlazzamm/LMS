import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo-footer.png";
import "./Footer.css"
import { CiMap } from "react-icons/ci";

function Footer (){
    return(
        <footer className="footer">
            <div className="logo-footer">
                <img src={logo} alt="logo"></img>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vitae risus nec dui venenatis dignissim.</p>
                <span>CONNECT WITH:
                     <ul>
                    <li><a href="#"><i className="fa fa-instagram"></i></a></li>
                    <li><a href="#"><i className="fa fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fa fa-youtube"></i></a></li>
                    <li><a href="#"><i className="fa fa-pinterest"></i></a></li>
                </ul>
                </span>
            </div>

            <div>
                <h4>Courses</h4>
                <ul>
                    <li><a href="#">Creative Writing</a></li>
                    <li><a href="#">Digital Marketing</a></li>
                    <li><a href="#">SEO Business</a></li>
                    <li><a href="#">Social Marketing</a></li>
                    <li><a href="#">Graphic Design</a></li>
                    <li><a href="#">Website Development</a></li>
                </ul>
            </div>

            <div>
                <h4>Company</h4>
                <ul>
                    <li><Link to={"/About"}>About Us</Link></li>
                    <li><a href="#">Knowledge Base</a></li>
                    <li><a href="#">Affiliate Program</a></li>
                    <li><a href="#">Community</a></li>
                    <li><a href="#">Market API</a></li>
                    <li><a href="#">Support Team</a></li>
                </ul>
            </div>

            <div>
                <h4>Contact Info</h4>
                <div>
                    <h3>Phone Number</h3>
                    <p>+88 457 845 695</p>
                </div>
                <div>
                    <h3>Email Address</h3>
                    <p>example#yourmail.com</p>
                </div>
                <div>
                    <h3>Location</h3>
                    <p>California, USA</p>
                </div>
            </div>

            <div className="footer-seprator"></div>

            <p>© 2025 Edusion. All Rights Reserved</p>

            <div className="terms-privacy">
                <ul>
                    <li><a href="#">Terms & Conditions</a></li>
                    <li><a href="#">Special</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer;