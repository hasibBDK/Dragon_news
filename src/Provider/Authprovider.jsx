import { createContext, useEffect, useState } from "react"
import app from "../Firebase/firebase.config";

import {createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";

export const Authcontext = createContext(null);

const Authprovider = ({children}) => {
    const auth = getAuth(app)
    const [user,setUser]=useState(null);
    const [loading,setLoading] = useState(true);

    const createUser = (email,password) => {
        return createUserWithEmailAndPassword(auth,email,password);
    }

    const loginUser = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password);
    }

    const logout = () => {
        return signOut(auth);
    }

    const UpdateuserProfile = (profile) => {
        return updateProfile(auth.currentUser, profile);
    }

    const Authinfo = {
        user,
        setUser,
        createUser,
        logout,
        loginUser,
        loading,
        UpdateuserProfile,
    }

    useEffect(()=>{
       const unsubscribe = onAuthStateChanged(auth,currentUser=>{
            setUser(currentUser);
            setLoading(false);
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