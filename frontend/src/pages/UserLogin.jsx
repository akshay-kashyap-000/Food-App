import React from 'react'
import '../styles/variables.css'
import '../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
  const navigate = useNavigate()

  const handleSubmit=async(e)=>{
    e.preventDefault();
    const email = e.target.email.value
    const password = e.target.password.value

    const response = await axios.post("http://localhost:3000/api/auth/user/login",{
      email,
      password
    },{
      withCredentials:true,  //! used to save the token in the cookies
    })
    
    console.log(response.data); 
        
        navigate('/') 

  }


  return (
    <div className="auth-root">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">U</div>
          <div className="brand-title">FoodApp — User</div>
        </div>

        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">Sign in to continue to your account.</div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Email</label>
            <input type="email" name='email' placeholder="you@example.com" />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input type="password" name='password' placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="small"><a className="btn secondary inline" href="/user/register">Create account</a></div>
            <button className="btn" >Sign in</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserLogin
