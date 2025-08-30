import "./CoursesSection.css";
import CourseCard from "../../../sharedComponents/courseCard/CoureseCard";
import { courses } from "../coursesInfo/CoursesInfo"
import { useState } from "react";

function CoursesSection() {
  const [order, setOrder] = useState("A-Z");

  
  const sortedCourses = [...courses].sort((a, b) => {
    if (order === "A-Z") {
      return a.text.localeCompare(b.text);
    }

    else if (order === "Z-A"){
      return b.text.localeCompare(a.text);
    }
    else if (order === "NewestFirst"){
      return b.id - a.id;
    }
    else {
      return a.id - b.id;
    }
  });

  return (
    <section className="Courses-section-container">
      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="A-Z">Course Title (A-Z)</option>
        <option value="Z-A">Course Title (Z-A)</option>
        <option value="NewestFirst">Release Date (newest first)</option>
        <option value="OldestFirts">Release Date (oldest first)</option>
      </select>

      <div className="courses-layout">
        {sortedCourses.map((e) => (
          <CourseCard
            key={e.id}
            imgSrc={e.imgSrc}
            topic={e.topic}
            text={e.text}
            numOfLessons={e.numOfLessons}
            numOfHours={e.numOfHours}
            rate={e.rate}
            level={e.level}
            price={e.price}
          />
        ))}
      </div>
    </section>
  );
}

export default CoursesSection;
