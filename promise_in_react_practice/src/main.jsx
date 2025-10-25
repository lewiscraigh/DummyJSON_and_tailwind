import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"
import { ClerkProvider } from '@clerk/clerk-react'
import UserAuthProvider from './context/userAuthProvider/UserAuthProvider.jsx'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if(!PUBLISHABLE_KEY){
    throw new Error("Add clerk key to .env file");
}

createRoot(document.getElementById('root')).render(
    
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <BrowserRouter>
            <UserAuthProvider>
                <App />
            </UserAuthProvider>
        </BrowserRouter>
    </ClerkProvider>
)
