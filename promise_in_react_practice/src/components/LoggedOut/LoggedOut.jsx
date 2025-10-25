import {useContext, useState} from "react";
import { UserAuthContext } from "../../context/userAuthProvider/UserAuthProvider";
import { useSignIn } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

function LoggedOut(){

    const navigate = useNavigate();
    const {isLoaded, signIn, setActive} = useSignIn();
    const {logUserIn} = useContext(UserAuthContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleEmail(event){
        setEmail(event.target.value);
    }

    function handlePassword(event){
        setPassword(event.target.value);
    }
    
    async function handleLogin(event){
        event.preventDefault();
        
        try{
            
            const signInAttempt = await signIn.create({
                identifier: email,
                password,
            });

            if(signInAttempt.status === "complete"){
                await setActive({session: signInAttempt.createdSessionId});
                console.log("Session created, redirecting to dashboard...")
                navigate("/dashboard");
            }else{
                console.log(signInAttempt);
            }

        }catch(error){
            console.log(error);
        }
        
    }

    if(!isLoaded) return;

    return(
        <>
            <div className="bg-[#101828] h-screen flex flex-col justify-center items-center">
                <h1 className="text-white text-[28px] font-bold">Sign in to your account</h1>
                <form className="flex flex-col mt-12">
                    <label className="text-white font-medium">Email address</label>
                    <input onChange={handleEmail} className="bg-[#1C2433] text-white mt-2 mb-6 w-100 h-10 rounded-md outline-[#615FFF]" type="text" value={email}></input>
                    <label className="text-white font-medium">Password</label>
                    <input onChange={handlePassword} className="bg-[#1C2433] text-white mt-2 mb-6 w-100 h-10 rounded-md outline-[#615FFF]" type="password" value={password}></input>
                    <button onClick={handleLogin} className="text-white bg-[#615FFF] w-100 h-10 rounded-md cursor-pointer">Sign in</button>
                </form>
            </div>
        </>
    )
}

export default LoggedOut;