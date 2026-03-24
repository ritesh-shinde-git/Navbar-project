import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()   // ✅ ADD THIS

  const handleLogin = (e) => {     // ✅ UPDATE THIS FUNCTION HERE
    e.preventDefault()

    if(email === "admin@gmail.com" && password === "1234"){
      navigate("/home")            // ✅ REDIRECT
    } else {
      alert("Invalid Credentials")
    }
  }

  return (
    <div style={{textAlign:'center', marginTop:'100px'}}>
      <h2>Login Page</h2>

      <form onSubmit={handleLogin}>   {/* ✅ CONNECT HERE */}
        
        <input 
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        /><br/><br/>

        <input 
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        /><br/><br/>

        <button type="submit">Login</button>

      </form>
    </div>
  )
}

export default Login