export default function UserStatus({status}){
    return(
    <>
        <p>A felhasználó {status ? "Online" : "Offline"}</p>
    </>
    )
}