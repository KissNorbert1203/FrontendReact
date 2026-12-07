import GradeResult from './GradeResults'

export default function StudentCard({name, className, language, projectFinished, github, score}){
    return(
        <>
            <h3><hr /> {name}</h3>
            <h3>{className}</h3>
            <h3>{language}</h3>
            <h3>{projectFinished ? "✅ projekt kész" : "⏳ projekt folyamatban"}</h3>
            <h3>{github ? `Github: ${github}` : "Nincs github fiók"} </h3>
            <GradeResult pontok = {score}/>
            <p><hr /></p>
        </>
    )
}