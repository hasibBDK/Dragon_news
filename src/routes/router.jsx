import { createBrowserRouter, Navigate } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayot";
import Newspage from "../Pages/Newspage";
import AuthLayout from "../layouts/Authlayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Readpage from "../Pages/Readpage";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: "",
                element: <Navigate to={"/category/01"}></Navigate>,
            },
            {
                path: "/category/:id",
                element: <Newspage></Newspage>,
                loader: ({params})=>fetch(`https://openapi.programming-hero.com/api/news/category/${params.id}`)
            },
        ]
    },
    
    {
        path: "/news/:id",
        element: <PrivateRoute>
            <Readpage></Readpage>
        </PrivateRoute>,
        loader : ({params})=> fetch(`https://openapi.programming-hero.com/api/news/${params.id}`)
    },
    {
        path: "auth",
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: "login",
                element: <Login></Login>,
            },
            {
                path: "register",
                element: <Register></Register>,
            },
        ]
    },
    {
        path: "*",
        element: <div>Error</div>,
    }
]);

export default router;