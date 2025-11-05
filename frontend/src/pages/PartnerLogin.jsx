import React from 'react'
import '../styles/variables.css'
import '../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PartnerLogin = () => {

  const navigate = useNavigate()

  const handleSubmit = async (e)=>{
    e.preventDefault();

    let email = e.target.email.value
    let password = e.target.password.value

    const response = await axios.post("http://localhost:3000/api/auth/food-partner/login",{
      email,
      password
    },{
      withCredentials:true
    })

    console.log(response.data);
  
    navigate('/create-food')
    
  }
  return (
    <div className="auth-root">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">P</div>
          <div className="brand-title">FoodApp — Partner</div>
        </div>

        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">Sign in to manage your listings and orders.</div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Email</label>
            <input type="email" name='email' placeholder="partner@example.com" />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input type="password" name='password' placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="small"><a className="btn secondary inline" href="/food-partner/register">Create account</a></div>
            <button className="btn">Sign in</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PartnerLogin
