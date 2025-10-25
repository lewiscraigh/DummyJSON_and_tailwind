import { useState, useEffect, useContext } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom';
import LoggedIn from './components/LoggedIn/LoggedIn';
import { UserAuthContext } from './context/userAuthProvider/UserAuthProvider';
import LoggedOut from './components/LoggedOut/LoggedOut';


function App() {

  const {userIsAuth, isLoggedIn, setIsLoggedIn} = useContext(UserAuthContext);
  
  return (
    <>
      <Routes>
        <Route path='/' element={<LoggedOut />} />
        <Route path="/dashboard" element={<LoggedIn />} />
      </Routes>
      {/* {isLoggedIn ? <LoggedIn /> : <LoggedOut />} */}
      {/* {<LoggedIn />} */}
    </>
  )
}

export default App
