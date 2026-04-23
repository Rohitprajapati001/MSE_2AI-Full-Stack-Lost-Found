import { useState } from "react";
import API from "../api";

function Register() {
  const [data, setData] = useState({ name:"Rohit", email:"test123@gmail.com", password:"123456" });

  const register = async () => {
    await API.post("/register", data);
    alert("Registered");
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <input placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button onClick={register}>Register</button>
    </div>
  );
}

export default Register;