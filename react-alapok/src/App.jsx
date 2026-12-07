
/*import UserStatus from './components/UserStatus'*/
import Student from './components/Student'
import Admin from './components/Admin'
import AgeCheck from './components/AgeCheck'
import Login from './components/Login'
import StudentCard from './components/StudentCard'

export default function App() {
  return (
    <>
      <Student
        present = {true}
        name = "Kiss Péter" />
      <Student
        present = {false}
        name = "Urbán Dávid Péter" />

      <Admin isAdmin = {true}/>
      <Admin isAdmin = {false}/>

      <AgeCheck kor = {20}/>
      <AgeCheck kor = {15}/>

      <Login isLoggedIn={true}/>
      <Login isLoggedIn={false}/>

      <StudentCard name="asd" />
    </>
  )
}








/*
import Termek from './components/Termekek'
import './App.css'
function Student({ name, className, profession }) {
  return (
    <>
      <h2>{name}</h2>
      <h3> {className}</h3>
      <p>{profession}</p>
    </>
  )
}
*/
/* import Header from './components/Header'
import Footer from './components/Footer';
import StudentList from './components/StudentList'


export default function App() {
  return (
    <>
      <Termek
        nev="porszivo"
        kategoria="haztartasi"
        ar="15 000 Ft"
        leiras="nagyon jo"
        ertekeles="5.0"
      />
      <Termek
        nev="gamer egér"
        kategoria="játék"
        ar="20 000 Ft"
        leiras="szenzoros"
        ertekeles="4.5"
      />
      <Termek
        nev="karóra"
        kategoria="digitális"
        ar="45 000 Ft"
        leiras="NFC"
        ertekeles="4.0"
      />
      {
      <Student
        name = "Norbi"
        className = "klassz"
        profession = "profi"
      />
      <Student 
        name = "Dévid"
        className = "klassz2"
        profession = "profi2"
      />
      <Student 
        name = "Dominik"
        className = "klassz3"
        profession = "profi3"
      />
      }

    </>
  )
}
/* 
export default function Udvozlet(){
  return (
  <>
    <h1>Üdv React!</h1>
    <p>Ez a JavaScriptből került az oldalra.</p>
  </>
  )
}
 */

/* export default function StudentCard(){
  return(
    <>
      <h2>Név: Dávid</h2>
      <h3>Évfolyam: 13.</h3>
      <p>Kedvenc programozási nyelv: js</p>
      <p>Hobbi: vakarózás</p>
    </>
  )
} */