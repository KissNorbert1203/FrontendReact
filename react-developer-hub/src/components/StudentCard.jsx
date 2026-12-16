

export default function StudentCard({name, className, age, image, github, skills, active}){
    return(
        <article className="card">
            <img src={image} className="rounded-circle"/>
                <p>Név: {name}</p>
                <p>Osztály: {className}</p>
                <p>Kor: {age}</p>
                <p>Github: {github}</p>
                <p>Képességek: {skills}</p>
                <p>{active ? "Aktív felhasználó" : "Inaktív felhasználó"}</p>
        </article>
    )
}