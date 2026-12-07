import Header from './components/Header'
/*import StudentCard from './components/StudentCard'*/
import Footer from './components/Footer'
import StudentCard from './components/StudentCard'
/*import './App.css'*/

export default function App() {
  return (
    <>
      <Header />
      <StudentCard 
        name="Imre"
        className="elso"
        language="JavaScript"
        projectFinished={true}
        github="Imre123"
        score={90}
        />
      <StudentCard 
        name="Lajos"
        className="masodik"
        language="TypeScript"
        projectFinished={false}
        github=""
        score={60}/>
      <StudentCard 
        name="Mátyás"
        className="harmadik"
        language="C#"
        projectFinished={true}
        github=""
        score={85}/>
      <Footer />
    </>
  )
}