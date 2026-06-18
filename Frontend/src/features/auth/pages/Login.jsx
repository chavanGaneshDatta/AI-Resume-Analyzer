import React, { useState } from 'react'
import '../auth.form.scss'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'


const Login = () => {
    const { loading, handleLogin } = useAuth()
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await handleLogin({email, password})
        navigate('/')
    }

    if(loading) {
        return (
            <main>
                <h1>
                    Loading...
                </h1>
            </main>
        )
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" onChange={(e) => setemail(e.target.value)} value={email} name="email" placeholder="Enter your email" />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" onChange={(e) => setpassword(e.target.value)} value={password} name="password" placeholder="Enter your password" />
                </div>
                <button className="button primary-button">Login</button>
            </form>
            <p>Already have an account? <Link to={"/register"}>Register</Link></p>
        </div>
    </main>
  )
}

export default Login