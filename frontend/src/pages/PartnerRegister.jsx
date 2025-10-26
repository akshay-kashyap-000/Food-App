import React from 'react'
import '../styles/variables.css'
import '../styles/auth.css'

const PartnerRegister = () => {
    return (
        <div className="auth-root">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="brand-mark">P</div>
                    <div className="brand-title">FoodApp — Partner</div>
                </div>

                <div className="auth-title">Partner registration</div>
                <div className="auth-sub">Create a partner account to manage your menu and orders.</div>

                <form className="auth-form">
                    <div className="form-field">
                        <label>Business name</label>
                        <input type="text" placeholder="Restaurant or cloud kitchen" />
                    </div>

                    <div className="form-field">
                        <label>Contact email</label>
                        <input type="email" placeholder="partner@example.com" />
                    </div>

                    <div className="form-field">
                        <label>Password</label>
                        <input type="password" placeholder="••••••••" />
                    </div>

                    <div className="actions">
                        <div className="small">Already partner? <a className="link" href="/food-partner/login">Sign in</a></div>
                        <button className="btn" type="button">Create account</button>
                    </div>
                    <div className="alt-action">
                        <a className="btn secondary full" href="/user/register">Register as User</a>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default PartnerRegister
