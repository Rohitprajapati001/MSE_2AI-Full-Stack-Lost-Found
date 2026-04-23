import { useState } from "react";
import API from "../api";

function Login() {
  const [data, setData] = useState({ email: "test123@gmail.com", password: "" });

  const login = async () => {
    const res = await API.post("/login", data);
    localStorage.setItem("token", res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;