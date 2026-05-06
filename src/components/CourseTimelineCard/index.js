// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'

import './index.css'

const CourseTimelineCard = props => {
  const {courseDetails} = props
  const {courseTitle, description, duration, tagsList} = courseDetails

  return (
    <div className="course-card">
      <div className="heading-container">
        <h1 className="course-heading">{courseTitle}</h1>
        <p className="time-container">
          <AiFillClockCircle />
          {duration}
        </p>
      </div>
      <p>{description}</p>
      <ul className="tags-contianer">
        {tagsList.map(eachTag => (
          <li key={eachTag.id} className="tags-list">
            <p className="tags-list-para">{eachTag.name}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CourseTimelineCard
