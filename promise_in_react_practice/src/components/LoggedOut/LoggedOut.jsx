import {useContext, useState} from "react";
import { UserAuthContext } from "../../context/userAuthProvider/UserAuthProvider";

function LoggedOut(){

    const {logUserIn} = useContext(UserAuthContext);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function handleUsername(event){
        setUsername(event.target.value);
    }

    function handlePassword(event){
        setPassword(event.target.value);
    }
    
    function handleLogin(event){
        event.preventDefault();
        console.log(username);
        console.log(password);
        logUserIn(username, password);
        
    }

    return(
        <>
            <div className="bg-[#101828] h-screen flex flex-col justify-center items-center">
                <h1 className="text-white text-[28px] font-bold">Sign in to your account</h1>
                <form className="flex flex-col mt-12">
                    <label className="text-white font-medium">Email address</label>
                    <input onChange={handleUsername} className="bg-[#1C2433] text-white mt-2 mb-6 w-100 h-10 rounded-md outline-[#615FFF]" type="text" value={username}></input>
                    <label className="text-white font-medium">Password</label>
                    <input onChange={handlePassword} className="bg-[#1C2433] text-white mt-2 mb-6 w-100 h-10 rounded-md outline-[#615FFF]" type="password" value={password}></input>
                    <button onClick={handleLogin} className="text-white bg-[#615FFF] w-100 h-10 rounded-md cursor-pointer">Sign in</button>
                </form>
            </div>
        </>
    )
}

export default LoggedOut;