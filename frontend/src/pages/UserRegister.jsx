import React from 'react'
import '../styles/variables.css'
import '../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {


    const navigate = useNavigate()

    const handleSubmit = async (e)=>{
        e.preventDefault();
        console.log(e);
        
        const fullName = e.target.fullName.value;
        const email = e.target.email.value;
        const password = e.target.password.value
        
        const response = await axios.post("http://localhost:3000/api/auth/user/register",{
            fullName,
            email,
            password
        },{
            withCredentials:true //! used to save the token in the cookies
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

                <div className="auth-title">Create your account</div>
                <div className="auth-sub">Register as a user to browse and order food.</div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label>Name</label>
                        <input type="text" placeholder="Full name" name='fullName' />
                    </div>

                    <div className="form-field">
                        <label>Email</label>
                        <input type="email" placeholder="you@example.com" name='email' />
                    </div>

                    <div className="form-field">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" name='password' />
                    </div>

                    <div className="actions">
                        <div className="small">Already have an account? <a className="link" href="/user/login">Sign in</a></div>
                        <button className="btn" >Create account</button>
                    </div>
                    <div className="alt-action">
                        <a className="btn secondary full" href="/food-partner/register">Register as Food Partner</a>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default UserRegister 
