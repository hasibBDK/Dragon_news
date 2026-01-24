import { createBrowserRouter, Navigate } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayot";
import Newspage from "../Pages/Newspage";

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
        path: "/news",
        element: <div>News</div>,
    },
    {
        path: "auth",
        element: <div>Login</div>,
    },
    {
        path: "*",
        element: <div>Error</div>,
    }
]);

export default router;