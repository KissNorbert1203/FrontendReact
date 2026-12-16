import StudentCard from '../components/StudentCard'
import {students} from '../data/students'

export default function StudentList(){
    return(
        <section>
            <h5>Tanulók</h5>
                {students.map(student => 
                <ul key={student.id}>
                    <StudentCard 
                        name = {student.name}
                        osztaly={student.className}
                        age={student.age}
                        image={student.image}
                        github={student.github}
                        skills={student.skills}
                        active={student.active}
                        />

                </ul>)}
        </section>
    )
}