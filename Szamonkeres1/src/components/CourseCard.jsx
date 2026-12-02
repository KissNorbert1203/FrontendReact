export default function StudentCard({tantargy, oktato, oraszam}){
    return(
        <>
            <div className="courseCard">
                <p>{tantargy} - Oktató: {oktato} - {oraszam} óra</p>
            </div>
        </>
    )
}