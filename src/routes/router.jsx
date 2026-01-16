import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
    {
        path: "/",
        element: <div>Hello world!</div>,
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