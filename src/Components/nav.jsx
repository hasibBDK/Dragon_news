import { Link } from "react-router-dom";
import usericon from "../assets/user.png";
import { useContext } from "react";
import { Authcontext } from "../Provider/Authprovider";
const Nav = () => {
    const {user,logout} = useContext(Authcontext)
    return (
        <div className="flex justify-between items-center">
            <div className="">{user && user.email}</div>
            <div className="nav space-x-4  ">
                <Link to="/">Home</Link>
                <Link to="/career">Career</Link>
                <Link to="/about">About</Link>
                
            </div>
            <div className="logo flex gap-2 items-center justify-center ">
               <img className="" src={usericon} alt="user logo" />
               {
                   user ? <button onClick={logout} className="btn btn-neutral rounded-none">Logout</button> : <Link to="/auth/login" className="btn btn-neutral rounded-none">login</Link> 
               }
               
            </div>
            
       </div>
       
    )
}
export default Nav;