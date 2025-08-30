import "./WhyChooseEdusionSection.css";
import "../../../../sharedStyles/sectionTitle/SectionTitle.css";
import { BsBook } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";
import { TiEyeOutline } from "react-icons/ti";
import { TfiLightBulb } from "react-icons/tfi";
import { LuMail } from "react-icons/lu";

import BestFeaturesCard from "../../../aboutComponents/bestFeaturesCard/BestFeaturesCard";

function WhyChooseEdusionSection(){
    return(
        <section className="why-choose-edusion-section-container">
            <div className="section-title">
                <h2>WHY CHOOSE EDUSION <span></span></h2>
                <p>Find The <span>Best Features</span> Of Edusion</p>
            </div>
            <div className="why-choose-edusion-section-cards">
                <BestFeaturesCard title="learn more anywhere" description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                icon={<BsBook/>}/>
                <BestFeaturesCard title="expert instructor" description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                icon={<FaRegHeart/>}/>
                <BestFeaturesCard title="team management" description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                icon={<IoPersonOutline/>}/>
                <BestFeaturesCard title="course planing" description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                icon={<TiEyeOutline/>}/>
                <BestFeaturesCard title="teacher monitoring" description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                icon={<TfiLightBulb/>}/>
                <BestFeaturesCard title="24/7 strong support" description="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor ut labore."
                icon={<LuMail/>}/>
            </div>
        </section>
    )
}

export default WhyChooseEdusionSection;