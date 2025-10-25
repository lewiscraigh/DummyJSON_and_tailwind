import {useContext} from "react";
import { UserAuthContext } from "../../context/userAuthProvider/UserAuthProvider";
import { SignOutButton } from "@clerk/clerk-react";

function ProfileDropdown(){

    const {logUserOut} = useContext(UserAuthContext);

    

    return(
        <>
            <div id="dropdown" className="absolute -bottom-40 -left-38 min-w-50 bg-[#372AAC] text-white p-8">
                <p className="mb-5">Signed in as Lewis</p>
                <div>
                    <p className="cursor-pointer">Profile</p>
                    <SignOutButton />
                </div>
            </div>
        </>
    )
}

export default ProfileDropdown;