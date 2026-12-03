import "./profile.css"
import profilePic from './sourav_image.jpg';

function Profile_pic(){
    return (
        <div className="img">
            <img src={profilePic} alt="sourav image" />
        </div>
        
    )
}

export default Profile_pic