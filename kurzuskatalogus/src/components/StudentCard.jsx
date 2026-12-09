import GradeResult from './GradeResults'

export default function StudentCard({name, osztalyName, language, projectFinished, github, score}){
    return(
        <section className="card m-3" style={{width: '320px'}}>
            <div className="card-body">
                <h3 className="card-title"><hr /> {name}</h3>
                <h3 className="card-text">{osztalyName}</h3>
                <h3 className="card-text">{language}</h3>
                <h3 className="card-text">{projectFinished ? "✅ projekt kész" : "⏳ projekt folyamatban"}</h3>
                <h3 className="card-text">{github ? `Github: ${github}` : "Nincs github fiók"} </h3>
                <GradeResult className="card-text" pontok = {score}/>
            </div>
        </section>
    )
}