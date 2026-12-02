export default function StudentCard({name, osztaly, kedvencNyelv, githubNev}){
    return(
        <>
            <div className="studentCard">
                <h2>{name}</h2>
                <p>Osztály: {osztaly}</p>
                <p>Kedvenc nyelv: {kedvencNyelv}</p>
                <p>Github: {githubNev}</p>
            </div>
        </>
    )
}