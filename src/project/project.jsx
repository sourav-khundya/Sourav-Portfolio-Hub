import Project_card from "../Project_cards/project_card"
import "./project.css"

function Project() {
    return (
        <>
            <div className="projects">
                <h2 className="head_name">Projects</h2>
                <div className="project_card">
                    <Project_card project_name="JOBPARVESH- Full Stack Job Portal"
                        tech={["PHP", "MySQL", "JavaScript"]} link_demo="https://jobparvesh.great-site.net/" link_github="https://github.com/sourav-khundya/JobParvesh"/>
                    <Project_card project_name="Job Application Tracker"
                        tech={["HTML", "CSS", "JavaScript"]} link_demo="https://sourav-khundya.github.io/Job-Application-Tracker/" link_github="https://github.com/sourav-khundya/Job-Application-Tracker"/>
                </div>
            </div>

        </>

    )
}

export default Project