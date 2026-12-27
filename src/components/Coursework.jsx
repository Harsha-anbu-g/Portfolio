import profile from "../data/profile";
import { newTab } from "../lib/links";
import { joinWithDots } from "../lib/text";
import Icon from "./ui/Icon";
import SectionHead from "./ui/SectionHead";

/* One course. The calendar's description opens under its name. */
const Course = ({ course }) => (
  <li>
    <details className="course">
      <summary>
        <span className="course-name">{course.name}</span>
        <span className="course-code">{course.code}</span>
        <Icon name="plus" size={18} />
      </summary>
      <p>{course.description}</p>
      <a href={course.link} className="text-link" {...newTab}>
        <Icon name="external" size={15} /> Concordia course page
        <span className="visually-hidden"> for {course.name}</span>
      </a>
    </details>
  </li>
);

export default function Coursework() {
  return (
    <section id="coursework" className="section on-dark">
      <div className="wrap">
        <SectionHead title="Relevant Coursework">
          Master's in Applied Computer Science: key courses across all semesters
        </SectionHead>
        {profile.coursework.map(({ semester, courses }) => (
          <div key={semester} className="rail semester">
            <h3>{semester}</h3>
            <ul>
              {courses.map((course) => (
                <Course key={course.code} course={course} />
              ))}
            </ul>
          </div>
        ))}
        <p className="rail semester semester-total">
          <strong>Completed 45 / 45 credits</strong>
          <span>{joinWithDots(["Master of Applied Computer Science", "Concordia University, Canada"])}</span>
        </p>
      </div>
    </section>
  );
}
