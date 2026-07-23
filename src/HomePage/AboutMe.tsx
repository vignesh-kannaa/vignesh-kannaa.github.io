import { IonCol, IonGrid, IonRow } from '@ionic/react'
import './AboutMe.css'

const AboutMe = () => {
  return (
    <div id="about" className="section_margin">
      <h1>About Me</h1>
      <hr></hr>
      <IonGrid>
        <IonRow className="section-margin-desc">
          <IonCol size="12" sizeMd="6">
            <h4 className="aboutme">
              I'm a Backend Software Engineer with over <span className="impWord">7 years</span> of
              experience designing and building scalable, high-performance applications. Throughout
              my career, I've worked across fintech and enterprise environments, developing
              distributed systems that prioritize reliability, performance, and maintainability. I
              enjoy turning complex business requirements into robust software solutions and
              continuously improving the systems I work on.
              <br />
              <br />
              My expertise
              lies in Java, Spring Boot, microservices, distributed systems, REST APIs, and
              event-driven architectures. I've worked with technologies such as Apache Kafka, Apache
              Flink, Kubernetes, Docker, SQL and NoSQL databases, and cloud-native development
              practices. I enjoy solving challenging engineering problems, optimizing system
              performance, and building software that can scale to support millions of transactions
              and users.
            </h4>
          </IonCol>
          <IonCol size="12" sizeMd="6">
            <div className="ion-text-center">
              <img
                className="image"
                src={require('../assets/images/vignesh.jpg')}
                alt="vignesh kanna"
              />
            </div>
          </IonCol>
        </IonRow>
      </IonGrid>
    </div>
  )
}
export default AboutMe
