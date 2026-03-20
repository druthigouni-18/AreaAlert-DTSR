import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";

function Login() {

const [id,setId] = useState("");
const [pass,setPass] = useState("");
const [msg,setMsg] = useState("");

const navigate = useNavigate();

 
const login = async () => {

  console.log("Login started");

  try {

    const res = await fetch("http://localhost:5000/police-login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: id,
        password: pass
      })
    });

    console.log("Request sent to backend");

    const data = await res.json();

    console.log("Backend response:", data);

    if (data.success) {
      alert("Login successful");
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }

  } catch (error) {

    console.log("Fetch error:", error);
    alert("Backend connection error");

  }

};




return(

<div className="card login">

<h2 className="title">Police Login</h2>

<p className="subtitle">Enter your credentials</p>

<label>Police ID</label>
<input
placeholder="Enter Police ID"
onChange={(e)=>setId(e.target.value)}
/>

<label>Password</label>
<input
type="password"
placeholder="Enter password"
onChange={(e)=>setPass(e.target.value)}
/>

<button onClick={login}>
Login
</button>

</div>

);

}

export default Login;