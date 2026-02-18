import { useState, useEffect } from "react"
import { supabase } from "../supabaseClient"
import { Link } from "react-router-dom"

export default function Notes() {
    const [notes, setNotes] = useState([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(false)

    const fetchNotes = async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            console.log("No user found");
            return;
        }

        let { data, error } = await supabase
            .from('notes')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching notes:', error);
        } else {
            setNotes(data || [])
        }
    }

    useEffect(() => {
        fetchNotes();
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!title.trim() || !description.trim()) return;

        setLoading(true)
        const { data: { user } } = await supabase.auth.getUser()

        if (editingId) {
            const { error } = await supabase
                .from('notes')
                .update({ title, description })
                .eq('id', editingId)

            if (error) {
                alert(error.message)
            } else {
                setEditingId(null)
            }
        } else {
            const { error } = await supabase
                .from('notes')
                .insert([{ title, description, user_id: user.id }])

            if (error) alert(error.message)
        }

        setTitle("")
        setDescription("")
        setLoading(false)
        fetchNotes()
    }

    const deleteNote = async (id) => {
        if (!confirm("Are you sure you want to delete this note?")) return;

        const { error } = await supabase
            .from('notes')
            .delete()
            .eq('id', id)

        if (error) {
            alert(error.message)
        } else {
            fetchNotes()
        }
    }

    const startEdit = (note) => {
        setEditingId(note.id)
        setTitle(note.title)
        setDescription(note.description)
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const cancelEdit = () => {
        setEditingId(null)
        setTitle("")
        setDescription("")
    }

    return (
        <div className="notes-container">
            <header className="notes-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <Link to="/"><button className="btn-secondary" style={{ padding: '8px 15px', fontSize: '0.9rem' }}>← Home</button></Link>
                </div>
                <h1>{editingId ? "Edit Note" : "My Notes"}</h1>
                <p>Manage your ideas efficiently</p>
            </header>

            <form onSubmit={handleSubmit} className="note-form">
                <input
                    type="text"
                    placeholder="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Note Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
                <div className="form-actions">
                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? "Saving..." : (editingId ? "Update Note" : "Add Note")}
                    </button>
                    {editingId && (
                        <button type="button" onClick={cancelEdit} className="btn-secondary">
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="notes-grid">
                {notes.length === 0 ? (
                    <p className="no-notes">No notes found. Create your first one!</p>
                ) : (
                    notes.map(note => (
                        <div key={note.id} className="note-card">
                            <div className="note-content">
                                <h3>{note.title}</h3>
                                <p>{note.description}</p>
                            </div>
                            <div className="note-footer">
                                <button onClick={() => startEdit(note)} className="btn-edit">Edit</button>
                                <button onClick={() => deleteNote(note.id)} className="btn-delete">Delete</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
