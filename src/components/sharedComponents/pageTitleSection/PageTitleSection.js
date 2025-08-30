import "./PageTitleSection.css";
import { Link } from "react-router-dom";

function PageTitleSection({title}){
    return (
        <section className="about-first-section-container">
            <div className="about-first-section-title">
                <h1>{title}</h1>
                <ul>
                    <li><Link to="/">Home</Link> / {title}</li>
                </ul>
            </div>
        </section>
    )
}

export default PageTitleSection;