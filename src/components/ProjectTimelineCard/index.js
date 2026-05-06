// Write your code here
import {AiFillCalendar} from 'react-icons/ai'

import './index.css'

const ProjectTimelineCard = props => {
  const {projectDetails} = props
  const {
    imageUrl,
    projectTitle,
    description,
    duration,
    projectUrl,
  } = projectDetails

  return (
    <div className="course-card">
      <img className="project-card-img" src={imageUrl} alt="project" />
      <div className="heading-container">
        <h1 className="course-heading">{projectTitle}</h1>
        <p className="time-container">
          <AiFillCalendar />
          {duration}
        </p>
      </div>
      <p>{description}</p>
      <a className="link-text" href={projectUrl}>
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
