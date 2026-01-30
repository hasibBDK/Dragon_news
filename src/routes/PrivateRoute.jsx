import { useContext } from "react"
import { Authcontext } from "../Provider/Authprovider"
import { Navigate, useLocation } from "react-router-dom";


const PrivateRoute =({children})=>{
    const {user,loading} = useContext(Authcontext);
    const location = useLocation();
    console.log(location);
    if(loading){
        return <span className="loading loading-bars loading-xl"></span>
    }
    if(user && user?.email)
    {
        return children;
    }
    return(
        <Navigate state={location.pathname} to ="/auth/login" ></Navigate>
    )
}
export default PrivateRoute;