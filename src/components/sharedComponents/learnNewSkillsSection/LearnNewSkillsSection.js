import "./LearnNewSkillsSection.css";
import image from "../../../assets/images/learn-new-skills-section.png"
import Button from "../button/Button";

function LearnNewSkillsSection(){
    return(
        <section className="learn-new-skills-section-container">
            <img src={image} alt="image"></img>
            <div>
                <h2>Learn new skills to go <span>ahead for your</span> career.</h2>
                <p>Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do eiusmod tempor incididunt ut labore et simply. From blogs to emails to ad copies, auto-generate catchy, original, and high-converting copies in popular tones languages.From blogs to emails to ad copies, auto-generate catchy, original and high-converting copies.</p>
                <p>Auto-generate catchy original and high-converting copies in popular tones languages. From blogs to emails to ad copies auto-generate catchy</p>
                <a href="#"><Button text="Explore More" type="green"/></a>
            </div>
        </section>
    )
}

export default LearnNewSkillsSection;