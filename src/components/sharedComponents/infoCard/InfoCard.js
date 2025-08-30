import "./InfoCard.css";

function InfoCard({imageSrc,text,number}){
    return(
        <div className="info-card">
            <img src={imageSrc} alt="info image"/>
            <div className="info-card-description">
                <span>{number}</span>
                <p>{text}</p>
            </div>

        </div>
    )
}

export default InfoCard;