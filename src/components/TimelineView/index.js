// Write your code here
import {Component} from 'react'
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

class TimeLineView extends Component {
  render() {
    const {timelineItemsList} = this.props

    const items = timelineItemsList.map(eachItem => ({title: eachItem.title}))

    return (
      <div className="main-container">
        <h1>
          <span>MY JOURNEY OF</span>CCBP 4.0
        </h1>
        <div className="chrono-container">
          <Chrono
            mode="VERTICAL_ALTERNATING"
            items={items}
            theme={{
              primary: ' #0967d2',
              secondary: ' #ffffff',
              cardBgColor: '#ffffff',
              cardForeColor: 'violet',
              titleColor: ' #0967d2',
            }}
          >
            {timelineItemsList.map(eachItem => {
              if (eachItem.categoryId === 'COURSE') {
                return (
                  <CourseTimelineCard
                    key={eachItem.id}
                    courseDetails={eachItem}
                  />
                )
              }
              return (
                <ProjectTimelineCard
                  key={eachItem.id}
                  projectDetails={eachItem}
                />
              )
            })}
          </Chrono>
        </div>
      </div>
    )
  }
}

export default TimeLineView
