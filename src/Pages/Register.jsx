import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Authcontext } from "../Provider/Authprovider";
import { useState } from "react";
const Register = () => {

  const {createUser,setUser,UpdateuserProfile} = useContext(Authcontext);
  const [error, setError] = useState({});
  const navigate = useNavigate();
    const handleSubmit = (event) => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;
        if(password.length < 6){
            setError({...error, password:"Password must be at least 6 characters long"});
            return;
        }
        console.log(name, photo, email, password);

        createUser(email, password)
        .then(result => {
            const user = result.user;
            console.log(user);
            setUser(user);
            UpdateuserProfile({displayName:name, photoURL:photo})
            .then(()=>{
                navigate("/");
            })
            .catch(err => console.log(err));
        })
        .catch(err => {
            console.log(err);
        })
    }

    return (
        <div className="flex justify-center items-center">
            <div className="card w-full max-w-lg shrink-0 shadow-xl mt-20 mb-20 p-5 rounded-none ">
                <h1 className="text-center text-xl font-bold mt-4">Register Your Account</h1>
                <div className="divider mx-10 mb-0"></div>
      <form onSubmit={handleSubmit} className=" card-body">

            <div className="form-control">
          <label className="label">

            <span className="label-text">Your Name</span>
          </label>
          <input name="name" type="text" placeholder="Your Name" className="input input-bordered" required />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Photo URL</span>
          </label>
          <input name="photo" type="text" placeholder="Photo URL" className="input input-bordered" required />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Email</span>
          </label>
          <input name="email" type="email" placeholder="email" className="input input-bordered" required />
        </div>
        <div className="form-control">
          <label className="label">
            <span className="label-text">Password</span>
          </label>
          <input name="password" type="password" placeholder="password" className="input input-bordered" required />
          {
            error.password && <p className="text-red-600 text-sm">{error.password}</p>
          }
          <label className="label">
            <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
          </label>
        </div>
        <div className="form-control mt-3">
          <button className="btn btn-primary">Register</button>
        </div>
        <p className="text-center text-sm mt-2 ">Already have an account? <Link to="/auth/login" className="text-blue-600 font-semibold">Login</Link></p>
      </form>
    </div>
        </div>
    );
};

export default Register;