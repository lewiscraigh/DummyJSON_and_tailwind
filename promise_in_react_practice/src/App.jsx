import { useState, useEffect, useContext } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import LoggedIn from './components/LoggedIn/LoggedIn';
import { UserAuthContext } from './context/userAuthProvider/UserAuthProvider';
import LoggedOut from './components/LoggedOut/LoggedOut';
import Layout from './components/Layout/Layout';


function App() {

  const {userIsAuth, isLoggedIn, setIsLoggedIn} = useContext(UserAuthContext);
  
  return (
    <>
      <Routes>
        <Route element={<SignedOut><Layout /></SignedOut>}>
        
        </Route>
        <Route path='/' element={<LoggedOut />} />
        <Route element={<SignedIn><Layout /></SignedIn>}>
          <Route path="/dashboard" element={<LoggedIn />} />
        </Route>
      </Routes>
      {/* {isLoggedIn ? <LoggedIn /> : <LoggedOut />} */}
      {/* {<LoggedIn />} */}
    </>
  )
}

export default App
