import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login({ setIsLogin }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = (e) => {

    e.preventDefault();

    const user = JSON.parse(
      localStorage.getItem("registeredUser")
    );

    if (!user) {
      alert("Please register first");
      return;
    }

    if (email === user.email && password === user.password) {

      localStorage.setItem("isLogin", "true");
      localStorage.setItem("currentUser", user.name);

      setIsLogin(true);  

      navigate("/");
    }
    else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">

      <form onSubmit={loginUser} className="bg-white p-8 shadow w-96">

        <h1 className="text-3xl font-bold text-center mb-5">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-red-600 text-white w-full p-2 rounded">
          Login
        </button>

        <p className="text-center mt-3">
          Don't have account?
          <Link to="/register" className="text-blue-600 ml-2">
            Register
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;