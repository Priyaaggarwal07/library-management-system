/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/purity */
import { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("isAuth", "true");
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("userId", res.data._id);

      window.location.replace("/dashboard");

    } catch (err) {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="login-page">

      {/* 🔥 RANDOM FLOATING CARDS */}
      <div className="bg-layer">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="floating-card"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>

      <div className="login-box">
        <h1>📚 Library</h1>

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>

    </div>
  );
};

export default Login;