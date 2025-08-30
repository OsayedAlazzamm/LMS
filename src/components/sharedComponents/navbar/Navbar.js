import "./Navbar.css";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { useEffect, useState } from "react";
import { RiMenuFill } from "react-icons/ri";
import Button from "../button/Button";

function Navbar({firstBtnText, secondBtnText}){
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 100) {
                setIsScrolled(true);
            }   
            else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
        window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return(
        <header className={`site-header ${isScrolled? "fade" : ""}`}>
            <nav className="navbar">
                <img src={logo} alt="logo"></img>
                <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
                     <RiMenuFill/>
                </div>
                <ul className={`nav-links ${isOpen ? "open" : ""}`}>
                    <li onClick={() => setIsOpen(false)}><Link to="/">Home</Link></li>
                    <li onClick={() => setIsOpen(false)}><Link to="/About">About</Link></li>
                    <li onClick={() => setIsOpen(false)}><Link to="/Courses">Courses</Link></li>
                    <li onClick={() => setIsOpen(false)}><Link to="/Contact">Contact</Link></li>
                </ul>
                <div className="register-section">
                    <Link to={`/${firstBtnText}`}><Button text={firstBtnText} type="green"/></Link>
                    <Link to={`/${secondBtnText}`}><Button text={secondBtnText} type="white"/></Link>
                </div>
            </nav>
        </header>
    )
}

export default Navbar;