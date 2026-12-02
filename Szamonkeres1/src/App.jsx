import Header from './components/Header'
import Footer from './components/Footer'
import StudentCard from './components/StudentCard'
import CourseCard from './components/CourseCard'
import './App.css'

export default function App(){
  return(
    <>
      <Header />

      <div>
        <StudentCard 
          name="Kiss Péter"
          osztaly="13.A"
          kedvencNyelv="JavaScript"
          githubNev="kissp"
        />
        <StudentCard 
          name="Nagy Anna"
          osztaly="13.A"
          kedvencNyelv="TypeScript"
          githubNev="nagyanna"
        />
        <StudentCard 
          name="Tóth Gábor"
          osztaly="13.B"
          kedvencNyelv="Python"
          githubNev="tgabor"
        />
        <StudentCard 
          name="Kiss Norbert"
          osztaly="13.D"
          kedvencNyelv="JavaScipt"
          githubNev="KissNorbert1203"
        />
      </div>

      <CourseCard 
        tantargy="React"
        oktato="Foki Zoltán"
        oraszam="32"
      />
      <CourseCard 
        tantargy="Adatbázis"
        oktato="Szőcs Gábor"
        oraszam="45"
      />

      <Footer />
    </>
  )
}