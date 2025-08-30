import "./BestFeaturesCard.css"

function BestFeaturesCard({title, description, icon}){
    return(
        <div className="best-features-card-container"> 
            <div className="best-features-card-title">
                <span>{icon}</span><a href="#">{title}</a>
            </div>
            <p>{description}</p>
        </div>
    )
}

export default BestFeaturesCard;