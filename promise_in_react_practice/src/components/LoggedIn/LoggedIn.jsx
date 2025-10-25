import {useState} from "react";
import Navbar from "../Navbar/Navbar";
import Dashboard from "../Dashboard/Dashboard";

function LoggedIn(){

    const [isToggled, setIsToggled] = useState(false);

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