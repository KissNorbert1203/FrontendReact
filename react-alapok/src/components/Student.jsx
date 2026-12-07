export default function Student({name, present}){
    return(
        <>
            <p> {present ? "✅" : "❌"} {name}</p>
        </>
    )
}