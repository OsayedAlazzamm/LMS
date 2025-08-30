import "./VideoSection.css";
import { IoPlaySharp } from "react-icons/io5";

function VideoSection(){
    return(
        <section className="video-section"> 
        
            <div className="overlay1"></div>
            <div className="overlay2"></div>
            <div><a href="https://www.youtube.com/watch?v=0KYxN1kJSb0" target="_balank"><IoPlaySharp/></a></div>

        </section>

    )
}

export default VideoSection;