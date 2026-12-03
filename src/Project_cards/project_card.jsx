import "./project_card.css"

function Project_card(p){
    return (
        <>
            <div className="card">
                <h2 className="project_name" >{p.project_name}</h2>
                <div className="tech_btns">
                    {p.tech.map((ele)=>(
                        (<button className="tech">{ele}</button>)
                    ))}
                </div>
                <button className="click_btn"><a href={p.link_demo}>Live Demo</a></button>
                <button className="click_btn github_link"><a href={p.link_github}>GitHub</a></button>
            </div>
        </>
        
    )
}

export default Project_card