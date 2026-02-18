import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function Home() {
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        // Check current session
        const getSession = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        getSession()

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null)
        })

        return () => subscription.unsubscribe()
    }, [])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        navigate("/signin")
    }

    return (
        <div className="home-container">
            <header className="notes-header">
                <h1>Welcome to CloudNotes</h1>
                <p>Your personal space for capturing and organizing ideas.</p>
            </header>

            <div className="home-actions">
                {user ? (
                    <>
                        <Link to="/notes"><button className="btn-primary">Go to My Notes</button></Link>
                        <button onClick={handleLogout} className="btn-secondary">Log Out</button>
                    </>
                ) : (
                    <>
                        <Link to="/signin"><button className="btn-primary">Sign In</button></Link>
                        <Link to="/signup"><button className="btn-secondary">Sign Up</button></Link>
                    </>
                )}
            </div>
        </div>
    );
}   