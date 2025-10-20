import {useState} from "react";
import Navbar from "../Navbar/Navbar";
import Dashboard from "../Dashboard/Dashboard";

function LoggedIn(){

    const [isToggled, setIsToggled] = useState(false);

    

    // async function changeColour(){
    //     const result = await isUserAuth();
    //     if(result){
    //         setIsToggled((prev) => !prev);
    //         console.log("You changed the colour!");
    //     }else{
    //         console.log("User could not be authenticated");
    //         logUserOut();
    //     }
        
    // }

    return(
        <>
            <div className="bg-[#101828] min-h-screen">
                <Navbar />
                <Dashboard />
            </div>
            
        </>
    )
}

export default LoggedIn;