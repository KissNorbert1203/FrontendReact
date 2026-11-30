export default function Termekek({nev, kategoria, ar, leiras, ertekeles}){
    return(
    <>
        <div class="student">
            <h2>Név: {nev}</h2>
            <h2>Kategória: {kategoria}</h2>
            <h2>Ár: {ar}</h2>
            <h2>Leírás: {leiras}</h2>
            <h2>Ertékelés: {ertekeles}</h2>
        </div>
    </>
    )
}