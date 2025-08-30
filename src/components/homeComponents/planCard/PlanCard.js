import "./PlanCard.css"

function PlanCard({price}){

    const plan =
        price == 0 ? "Free"
        : price <= 29 ? "Saver Plan"
        : "Unlimited Plan";
    
    const pricePerYear = price === 0 ? "Upgrade as you need":`$${price * 12} Per Year`;

    return(
        <div className="plan-card-container">
            <div className="plan-card-title">
                <h2>{plan}</h2>
                <h1>${price}</h1>
                <span>/Month</span>
                <span>{pricePerYear}</span>
            </div>
            <div className="plan-card-content">
                <ul>
                    <li>Learn at your own pace</li>
                    <li>Learn at your own pace</li>
                    <li>Learn at your own pace</li>
                    <li>Learn at your own pace</li>
                    <li>Learn at your own pace</li>
                    <li>Learn at your own pace</li>
                </ul>
            </div>
            <button>Start Now</button>
        </div>
        
    )
}

export default PlanCard;