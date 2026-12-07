export default function AgeCheck({kor}){
    return (
        <p>Belépés {kor >= 18 ? "engedélyezve" : "megtagadva"}</p>
    )
}