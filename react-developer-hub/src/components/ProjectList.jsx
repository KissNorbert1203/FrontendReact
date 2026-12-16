import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function ProjectList(){
    return(
        <section>
            <h5>Projektek</h5>
                {projects.map(project => 
                <ul key={project.id}>
                    <ProjectCard
                        title={project.title}
                        technology={project.technology}
                        studentId={project.studentId}
                        completed={project.completed}
                     />
        
                </ul>)}
        </section>
    )
}