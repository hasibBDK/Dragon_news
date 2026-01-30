import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Authcontext } from "../Provider/Authprovider";
import { useState } from "react";

const Login = () => {
  const { loginUser, setUser } = useContext(Authcontext);
  const [error, setError] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const handlelogin = (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);
    loginUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        setUser(user);
        navigate(location?.state ? location.state : "/");
      })
      .catch((err) => {
        console.log(err);
        setError({ ...error, login: err.message });
      });
  };

  return (
    <div className="flex justify-center items-center">
      <div className="card w-full max-w-lg shrink-0 shadow-xl mt-20 mb-20 p-5 rounded-none ">
        <h1 className="text-center text-xl font-bold mt-4">
          Login Your Account
        </h1>
        <div className="divider mx-10 mb-0"></div>
        <form onSubmit={handlelogin} className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              name="email"
              type="email"
              placeholder="email"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              name="password"
              type="password"
              placeholder="password"
              className="input input-bordered"
              required
            />
            {
              error.login && (
                <label className="label text-sm text-red-600">
                {error.login}
                </label>
              )
            }
            <label className="label">
              <a href="#" className="label-text-alt link link-hover">
                Forgot password?
              </a>
            </label>
          </div>
          <div className="form-control mt-3">
            <button className="btn btn-primary">Login</button>
          </div>
          <p className="text-center text-sm mt-2 ">
            Don't have an account?{" "}
            <Link to="/auth/register" className="text-blue-600 font-semibold">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
export default Login;
