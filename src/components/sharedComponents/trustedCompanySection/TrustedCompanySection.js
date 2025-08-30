import "./TrustedCompanySection.css"
import image1 from "../../../assets/images/company1.png"
import image2 from "../../../assets/images/company2.png"
import image3 from "../../../assets/images/company3.png"
import image4 from "../../../assets/images/company4.png"
import image5 from "../../../assets/images/company5.png"
import image6 from "../../../assets/images/company1.png"
import image7 from "../../../assets/images/company3.png" 
import { useState, useEffect } from "react"
function TrustedCompanySection(){
    
    const images = [image1, image2, image3, image4, image5, image6, image7];
    const [index,setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex(prev =>
                (prev + 1) >= images.length? 0 : (prev + 1)
                );
            }, 2000);

        return () => clearInterval(interval);
    }, []);

    return( 
        <section className="company-section-container">
            <div className="company-section-title">
                <h3>Trusted Company Arround The World! </h3>
            </div>

            <div className="slide-show">
                <div className="slider" style={{"--index":index}}>
                    {images.map((companyLogo,indx) => {
                       return(  <a href="#" key={indx}>
                                    <img src={companyLogo} alt="Company Logo"/> 
                                </a>
                                )
                    })}
                </div>
            </div>
        </section>
    )
}

export default TrustedCompanySection;