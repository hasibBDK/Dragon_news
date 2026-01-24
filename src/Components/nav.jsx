import { Link } from "react-router-dom";
import user from "../assets/user.png";
const Nav = () => {
    return (
        <div className="flex justify-between border items-center">
            <div className=""></div>
            <div className="nav space-x-4  ">
                <Link to="/">Home</Link>
                <Link to="/career">Career</Link>
                <Link to="/about">About</Link>
                
            </div>
            <div className="logo flex gap-2 items-center justify-center ">
               <img className="" src={user} alt="user logo" />
               <button className="btn btn-neutral rounded-none">login</button> 
            </div>
            
       </div>
       
    )
}
export default Nav;