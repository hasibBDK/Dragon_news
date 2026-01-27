import { createContext, useEffect, useState } from "react"
import app from "../Firebase/firebase.config";

import {createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

export const Authcontext = createContext(null);

const Authprovider = ({children}) => {
    const auth = getAuth(app)
    const [user,setUser]=useState(null);

    const createUser = (email,password) => {
        return createUserWithEmailAndPassword(auth,email,password);
    }

    const loginUser = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password);
    }

    const logout = () => {
        return signOut(auth);
    }

    const Authinfo = {
        user,
        setUser,
        createUser,
        logout,
        loginUser,
    }

    useEffect(()=>{
       const unsubscribe = onAuthStateChanged(auth,currentUser=>{
            setUser(currentUser);
        })
        return ()=>{
            unsubscribe();
        }
    },[])
    
    return (
        <Authcontext.Provider value={Authinfo}>
            {children}
        </Authcontext.Provider>
    )
}
export default Authprovider;