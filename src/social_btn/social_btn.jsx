import "./social_btn.css"

function Social_btn(p){
    
    return (

        <button className="social_btn"><a href={p.link}>{p.social}</a></button>
        
        
    )
}

export default Social_btn