import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    // const res = await axios.get("http://localhost:5000/api/notes");
    const res = await axios.get("https://notes-backend-jgh1.onrender.com/api/notes");
    
    setNotes(res.data);
  };

  const addNote = async () => {
    if(!title) return alert("Enter note title");
    // const res = await axios.post("http://localhost:5000/api/notes", { title });
     const res = await axios.post("https://notes-backend-jgh1.onrender.com/api/notes", { title });
    setNotes([...notes, res.data]);
    setTitle("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Notes App</h1>
      <input 
        type="text" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Enter note" 
      />
      <button onClick={addNote}>Add Note</button>
      <ul>
        {notes.map(note => <li key={note.id}>{note.title}</li>)}
      </ul>
    </div>
  );
}

export default App;
