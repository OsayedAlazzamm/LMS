import "./HeroSection.css"
import Button from "../../../sharedComponents/button/Button";
import FirstSectionCards from "../../../sharedComponents/firstSectionCards/FirstSectionCards";


function HeroSection(){
    return(
        <section className="hero-section">

            <h1>Get smart <span>opportunity for</span> your best future</h1>
            <p>It is a long established fact that reader will be distracted readable content of a page when.</p>
            <form>
                <input type="text" className="search-input" placeholder="Search Your Course Here" required/>
                <Button text="Search" type="search"/>
            </form>

            <div className="popular-topics">
                <span>Popular Topic:</span>
                <a href="#">Business</a>
                <a href="#">Data Science</a>
                <a href="#">Digital Program</a>
                <a href="#">Finance</a>
            </div>
            <FirstSectionCards/>
        </section>
    )
}

export default HeroSection;