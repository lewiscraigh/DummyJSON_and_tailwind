import { createContext, useState } from "react";

export const UserAuthContext = createContext(null);

function UserAuthProvider({ children }){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    async function logUserIn(username, password){
        const response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                
                username: username,
                password: password,
                expiresInMins: 1,
            }),
        })
        const data = await response.json();
        if(data.message){
            console.log("Invalid credentials innit");
        }else{
            localStorage.setItem("accessToken", data.accessToken);
            localStorage.setItem("refreshToken", data.refreshToken);
            localStorage.setItem("userInfo", JSON.stringify(data));
            setIsLoggedIn(true);
        }
    }

  async function checkAccessToken(){
    const response = await fetch('https://dummyjson.com/auth/me', {
      method: 'GET',
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem("accessToken"),
      }, 
    })
    const data = await response.json();
    if(data.message){
      return false;
    }else{
      return true;
    }
  }

  async function checkRefreshToken(){
    const response = await fetch('https://dummyjson.com/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        refreshToken: `${localStorage.getItem("refreshToken")}`,
        expiresInMins: 1,
      }),
    })
    const data = await response.json();
    if(data.message){
      return false;
    }else{
      console.log("Setting new accessToken and refreshToken");
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      return true;
    }
  }

  async function userIsAuth(){
    const hasAccessToken = await checkAccessToken();
    if(hasAccessToken){
      return true;
    }

    const hasRefreshToken = await checkRefreshToken();
    if(hasRefreshToken){
      return true;
    }

    return false;
  }

  function logUserOut(){
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("userInfo");
    setIsLoggedIn(false);
  }

    return(
        <UserAuthContext.Provider value={{logUserIn, userIsAuth, isLoggedIn, setIsLoggedIn, logUserOut}}>
            { children }
        </UserAuthContext.Provider>
    )
}

export default UserAuthProvider;