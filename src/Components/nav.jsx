import { Link } from "react-router-dom";
import usericon from "../assets/user.png";
import { useContext } from "react";
import { Authcontext } from "../Provider/Authprovider";
const Nav = () => {
    const {user,logout} = useContext(Authcontext)
    return (
        <div className="flex justify-between items-center">
            <div className="">{user && user.email}</div>
            <div className="nav space-x-4 font-bold ">
                <Link to="/" className="border p-2 rounded-lg">Home</Link>
                <Link to="/career" className="border p-2 rounded-lg">Career</Link>
                <Link to="/about" className="border p-2 rounded-lg">About</Link>
                
            </div>
            <div className="logo flex gap-2 items-center justify-center ">
                {
                    user && user?.email? <div> 
                    <img  className="w-15 h-14 rounded-xl " src={user.photoURL} alt="user photo" />
                     {user.displayName}
                    </div> : <img className="" src={usericon} alt="user logo" />
                }
               
               {
                   user ? <button onClick={logout} className="btn btn-neutral rounded-none">Logout</button> : <Link to="/auth/login" className="btn btn-neutral rounded-none">login</Link> 
               }
               
            </div>
            
       </div>
       
    )
}
export default Nav;