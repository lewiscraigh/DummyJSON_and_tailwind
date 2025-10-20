import { useState, useEffect, useContext } from 'react'
import './App.css'
import LoggedIn from './components/LoggedIn/LoggedIn';
import { UserAuthContext } from './context/userAuthProvider/UserAuthProvider';
import LoggedOut from './components/LoggedOut/LoggedOut';


function App() {

  const {userIsAuth, isLoggedIn, setIsLoggedIn} = useContext(UserAuthContext);
  
  useEffect(() => {
    if(localStorage.getItem("accessToken") || localStorage.getItem("refreshToken")){
      userIsAuth().then((value) => {
        if(value){
          setIsLoggedIn(true);
        }
      })
    }
  }, [])


  return (
    <>
      {isLoggedIn ? <LoggedIn /> : <LoggedOut />}
      {/* {<LoggedIn />} */}
    </>
  )
}

export default App
