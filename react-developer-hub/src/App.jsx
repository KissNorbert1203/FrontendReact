import Header from './components/Header'
import './App.css'
import StudentList from './components/StudentList'
import ProjectList from './components/ProjectList'
import Footer from './components/Footer'

export default function App() {
  return(
    <>
      <Header />
      <StudentList />
      <ProjectList />
      <Footer />
    </>
  )
}
