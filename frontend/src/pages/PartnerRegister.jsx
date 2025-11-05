import React from 'react'
import '../styles/variables.css'
import '../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PartnerRegister = () => { //? phone address email password


    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const businessName = e.target.name.value
        const contactName = e.target.contactName.value
        const phone = e.target.phone.value
        const address = e.target.address.value
        const email = e.target.email.value
        const password = e.target.password.value

        console.log(businessName, contactName, phone, address, email);


        const response = await axios.post("http://localhost:3000/api/auth/food-partner/register", {
            name: businessName,
            contactName,
            phone,
            address,
            email,
            password
        }, {
            withCredentials: true
        })

        console.log(response.data);

        navigate('/create-food')

    }
    return (
        <div className="auth-root">
            <div className="auth-card">
                {/* <div className="auth-brand">
                    <div className="brand-mark">P</div>
                    <div className="brand-title">FoodApp — Partner</div>
                </div> */}

                <div className="auth-title">Partner registration</div>
                <div className="auth-sub">Create a partner account to manage your menu and orders.</div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label>Business Name</label>
                        <input type="text" placeholder="name" name='name' />
                    </div>

                    <div className="form-field">
                        <label>Contact Name</label>
                        <input type="text" placeholder="contact name" name='contactName' />
                    </div>

                    <div className="form-field">
                        <label>Phone</label>
                        <input type="text" name='phone' placeholder="enter phone no" />
                    </div>
                    <div className="form-field">
                        <label>Address</label>
                        <input type="text" name='address' placeholder="enter your address" />
                    </div>

                    <div className="form-field">
                        <label>Contact email</label>
                        <input type="email" name='email' placeholder="partner@example.com" />
                    </div>

                    <div className="form-field">
                        <label>Password</label>
                        <input type="password" name='password' placeholder="••••••••" />
                    </div>

                    <div className="actions">
                        <div className="small">Already partner? <a className="link" href="/food-partner/login">Sign in</a></div>
                        <button className="btn" >Create account</button>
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
