

export default function StudentCard({name, osztaly, age, image, github, skills, active}){
    return(
        <div>
            <ul>
                <li>{name}</li>
                <li>{osztaly}</li>
                <li>{age}</li>
                <li>{image}</li>
                <li>github: {github}</li>
                <li>{skills}</li>
                <li>{active}</li>
            </ul>
        </div>
    )
}