import Social_btn from "../social_btn/social_btn"
import "./social.css"

function Social(){
    return (
        <>
        <div className="social_link">
        <h2 className="head_name">Connect</h2>
        <div className="social">
            <Social_btn social="LinkedIn" link="https://www.linkedin.com/in/sourav-khundya-930975453/"/>
            <Social_btn social="GitHub" link="http://github.com/sourav-khundya"/>
            <Social_btn social="Email" link="mailto:Khundiyasourav83@gmail.com"/>

        </div>
        </div>
        </>
    )
}

export default Social