export default function GradeResult({pontok}){
    if (pontok > 89) {
        return(
            <h3>jeles</h3>
        ) 
    }
    else if (pontok > 79 && pontok < 90 ) {
        return(
            <h3>Jó</h3>
        ) 
    }
    else if (pontok > 64 && pontok < 80 ) {
        return(
            <h3>Közepes</h3>
        ) 
    }
    else if (pontok > 49 && pontok < 65 ) {
        return(
            <h3>Elégséges</h3>
        ) 
    }
    else if (pontok < 50 ) {
        return(
            <h3>Elégtelen</h3>
        ) 
    }
}