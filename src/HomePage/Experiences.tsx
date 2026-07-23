import { IonCardContent } from '@ionic/react'
import './Experiences.css'
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component'
import 'react-vertical-timeline-component/style.min.css'

const Experiences = () => {
  return (
    <div id="experience" className="section_margin">
      <h1>Experiences</h1>
      <hr></hr>
      <VerticalTimeline>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#2f2b44', color: '#FFFFFF' }}
          contentArrowStyle={{ borderRight: '7px solid  #2f2b44' }}
          date="Jan 2024 - Present"
          iconStyle={{ background: '#ffffff' }}
          icon={<img src={require(`../assets/images/apexon_logo.png`)} alt="apexon logo" />}
        >
          <h3>Software Engineer II</h3>

          <h4>Apexon (Client: Goldman Sachs)</h4>
          <IonCardContent className="content">
            <ul>
              <li>
                Managed and enhanced a distributed, stateful stream-processing platform using Apache
                Flink and Kafka, processing around 100M risk events daily and generating real-time
                risk aggregations.
              </li>
              <li>
                Engineered and stabilized data-intensive systems supporting multi-region deployments
                (Americas, EMEA, APAC) across separate Kubernetes environments supporting multiple
                business units, improving platform scalability and operational reliability.
              </li>
              <li>
                Optimized risk breakdown APIs through database redesign, query optimization, and
                caching strategies, reducing response times from 5 minutes to 1 minute and further
                to under 50 seconds, handling multi- billion-record datasets.
              </li>
              <li>
                Led a major dependency removal initiative involving architectural planning,
                stakeholder coordination, and implementation across multiple upstream teams,
                reducing operational risk and simplifying long- term platform maintenance.
              </li>
            </ul>
          </IonCardContent>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#2f2b44', color: '#FFFFFF' }}
          contentArrowStyle={{ borderRight: '7px solid  #2f2b44' }}
          date="May 2021 - Aug 2022"
          iconStyle={{ background: '#ffffff' }}
          icon={<img src={require(`../assets/images/enqos-logo.png`)} alt="enqos logo" />}
        >
          <h3>Software Development Engineer</h3>

          <h4>Enqos</h4>
          <IonCardContent className="content">
            <ul>
              <li>
                Led and developed the backend for a comprehensive Subscription management system for
                E-commerce merchants, seamlessly integrating Payment Gateway Services.
              </li>
              <li>
                Implemented Automated Dunning Management for smooth recovery of failed transactions,
                achieving a 40% increase in customer retention by reducing subscription
                cancellations.
              </li>
              <li>
                Engineered and developed KODIE, a digital gift messaging app, leveraging advanced
                APIs and streamlined protocols for efficient message delivery, elevating the overall
                gifting experience.
              </li>
            </ul>
          </IonCardContent>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#2f2b44', color: '#FFFFFF' }}
          contentArrowStyle={{ borderRight: '7px solid  #2f2b44' }}
          date="May 2021 - Aug 2022"
          iconStyle={{ background: '#ffffff' }}
          icon={<img src={require(`../assets/images/hyundai-logo.png`)} alt="hyundai logo" />}
        >
          <h3>Associate Software Engineer</h3>

          <h4>Hyundai</h4>
          <IonCardContent className="content">
            <ul>
              <li>
                Developed and maintained backend services for the Kia automotive e-commerce
                platform, supporting online vehicle bookings, secure payment processing, and dynamic
                model catalogue management.
              </li>
              <li>
                Re-architected the employee expense management application by migrating from
                AngularJS to Angular 2.8, reducing load times by 25% and improving overall system
                responsiveness.
              </li>
            </ul>
          </IonCardContent>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: '#2f2b44', color: '#FFFFFF' }}
          contentArrowStyle={{ borderRight: '7px solid  #2f2b44' }}
          date="June 2018 - May 2019"
          iconStyle={{ background: '#ffffff' }}
          icon={<img src={require(`../assets/images/sysbiz-logo.png`)} alt="sysbiz logo" />}
        >
          <h3>Trainee Software Engineer</h3>

          <h4>Sysbiz technologies</h4>
          <IonCardContent className="content">
            <ul>
              <li>
                Contributed to an agile team effort to enhance sales forecasting, resulting in a 30%
                reduction in forecast errors.
              </li>
              <li>
                Streamlined data integration processes, ensuring seamless data flow between diverse
                sources by developing and maintaining ETL pipelines.
              </li>
            </ul>
          </IonCardContent>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  )
}
export default Experiences
