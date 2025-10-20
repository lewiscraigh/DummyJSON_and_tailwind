import {useContext} from "react";
import { UserAuthContext } from "../../context/userAuthProvider/UserAuthProvider";


function ProfileDropdown(){

    const {logUserOut} = useContext(UserAuthContext);

    function handleUserLogOut(){
        logUserOut();
    }

    return(
        <>
            <div id="dropdown" className="absolute -bottom-40 -left-38 min-w-50 bg-[#372AAC] text-white p-8">
                <p className="mb-5">Signed in as Lewis</p>
                <div>
                    <p className="cursor-pointer">Profile</p>
                    <p onClick={handleUserLogOut} className="cursor-pointer">Logout</p>
                </div>
            </div>
        </>
    )
}

export default ProfileDropdown;