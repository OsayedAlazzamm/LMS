import "./TopicCard.css"

function TopicCard({imgSrc,title,numOfCourses = "0"}){
    return(
        <div className="topic-card">
            <img src={imgSrc} alt="Topic Logo"/>
            <div>
                <h2><a href="#">{title}</a></h2>
                <span>{numOfCourses} Courses</span>
            </div>
        </div>
    )
}

export default TopicCard;