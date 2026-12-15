import Header from './components/Header'
import {students} from './data/students'
import StudentCard from './components/StudentCard'
import './App.css'

export default function App() {
  return(
    <>
      <Header />
      <StudentCard 
        name= {students.name}
        osztaly={students.className}
        age={students.age}
        image={students.image}
        github={students.github}
        skills={students.skills}
        active={students.active}
      />
    </>
  )
}
