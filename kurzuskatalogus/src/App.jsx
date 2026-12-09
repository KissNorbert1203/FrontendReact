import Header from './components/Header'
import Footer from './components/Footer'
import StudentCard from './components/StudentCard'
 
export default function App() {
  return (
    <>
      <Header/>
      <div className='container'>

        <h1 className="text-primary">Főcím</h1>
        <div className='row'>

        <StudentCard
        name="Peti"
        className='col-3'
        osztalyName="13A"
        language="C#"
        projectFinished={true}
        github=""
        pontok={100}
        />
        <StudentCard
        name="Gabi"
        className='col-3'
        osztalyName="13A"
        language="java"
        projectFinished={false}
        github="GabiGithub"
        pontok={30}
        />
        <StudentCard
        name="Sanyi"
        className='col-3'
        osztalyName="13A"
        language="python"
        projectFinished={false}
        github="SanyiGithub"
        pontok={70}
        />
        </div>
      </div>
 
      <Footer/>
    </>
  )
}