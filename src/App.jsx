import './App.css'
import Available from './available/available'
import Profile_pic from './profile/profile'
import Profile_text from './profile_text/profile_text'
import Project from './project/project'
import Skills from './skill_badge/skill'
import Social from './social_link/social'

function App() {

  return (
    <>
    <Profile_pic />
    <Profile_text />
    <Available />
    <Skills />
    <Project />
    <Social />
    </>
  )
}

export default App
