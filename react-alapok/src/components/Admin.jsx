import ControlPanel from "./ControlPanel"
import UserModifications from "./UserModifications"

export default function Admin(props){
    if (props.isAdmin) {
        return(
            <>
                <ControlPanel />
                <UserModifications />
            </>
        )
    }
    else{
        return <p>Nincs jogosultságod</p>
    }
}