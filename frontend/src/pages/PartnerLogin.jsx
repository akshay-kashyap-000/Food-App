import React from 'react'
import '../styles/variables.css'
import '../styles/auth.css'

const PartnerLogin = () => {
  return (
    <div className="auth-root">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">P</div>
          <div className="brand-title">FoodApp — Partner</div>
        </div>

        <div className="auth-title">Welcome back</div>
        <div className="auth-sub">Sign in to manage your listings and orders.</div>

        <form className="auth-form">
          <div className="form-field">
            <label>Email</label>
            <input type="email" placeholder="partner@example.com" />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>

          <div className="actions">
            <div className="small"><a className="btn secondary inline" href="/food-partner/register">Create account</a></div>
            <button className="btn" type="button">Sign in</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PartnerLogin
