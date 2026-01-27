import { Outlet } from "react-router-dom";
import Nav from "../Components/nav";


const AuthLayout = () => {
    return(
        <div className="font-poppins bg-[#F3F3F3]">
            <header className="py-4 w-11/12 mx-auto">
                <Nav></Nav>
            </header>
            <Outlet></Outlet>
        </div>
    )
}
export default AuthLayout;