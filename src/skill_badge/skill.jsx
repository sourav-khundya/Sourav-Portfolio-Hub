import Skill_btn from "../skill_btn/skill_btn"
import "./skill.css"

function Skills(){
    return (
        <div className="skills">
            <Skill_btn skill="HTML"/>
            <Skill_btn skill="CSS"/>
            <Skill_btn skill="JAVASCRIPT"/>
            <Skill_btn skill="PHP"/>
            <Skill_btn skill="MYSQL"/>
            <Skill_btn skill="REACT JS"/>

        </div>
        
    )
}

export default Skills