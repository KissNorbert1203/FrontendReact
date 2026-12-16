export default function ProjectCard({title, technology, studentId, completed}){
    return(
        <article className="card">
                <p>Cím: {title}</p>
                <p>Technológia:: {technology}</p>
                <p>készítő: {studentId}</p>
                <p>Folyamat: {completed ? "Kész" : "Folyamatban van"}</p>
        </article>
    )
}