const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let notes = [];

// GET all notes
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

// POST a new note
app.post('/api/notes', (req, res) => {
  const { title } = req.body;
  if(!title) return res.status(400).json({ error: "Title is required" });
  const newNote = { id: Date.now(), title };
  notes.push(newNote);
  res.json(newNote);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));