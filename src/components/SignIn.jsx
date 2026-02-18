import { useState } from "react"
import { supabase } from "../supabaseClient"
import { Link, useNavigate } from "react-router-dom"

export default function SignIn() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = e => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const submitHandler = async e => {
        e.preventDefault()
        setLoading(true)
        const { email, password } = formData
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
            setMessage(error.message)
            setLoading(false)
        } else {
            navigate("/notes")
        }
    }

    return (
        <div className="auth-container">
            <header className="notes-header">
                <h1>Sign In</h1>
                <p>Welcome back! Please enter your details.</p>
            </header>

            <form onSubmit={submitHandler} className="note-form">
                <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? "Signing In..." : "Continue"}
                </button>

                {message && <p className="error-message">{message}</p>}

                <div className="auth-footer">
                    <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
                    <Link to="/"><button type="button" className="btn-secondary" style={{ width: '100%', marginTop: '10px' }}>Back to Home</button></Link>
                </div>
            </form>
        </div>
    )
}