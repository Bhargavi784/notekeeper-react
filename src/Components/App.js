import React, { useState, useEffect } from "react";
import Header from "./Header";
import Greet from "./Greet";
import Footer from "./Footer";
import Note from "./Note";
import Form from "./Form";
import Time from "./Time";
import CreateArea from "./CreateArea";

const userIsRegistered = true;

function App() {
  const [notes, setNotes] = useState([]);

  // Fetch Notes from Backend
  useEffect(() => {
    fetch("http://localhost:5000/getNotes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Error fetching notes:", err));
  }, []);

  // Add Note
  function fetchNotes() {
    fetch("http://localhost:5000/getNotes")
      .then((res) => res.json())
      .then((data) => setNotes(data))
      .catch((err) => console.error("Error fetching notes:", err));
  }
  
  useEffect(() => {
    fetchNotes();
  }, []);
  
  function addNote(newNote) {
    fetch("http://localhost:5000/addNote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNote),
    })
      .then(() => fetchNotes())
      .catch((err) => console.error("Error saving note:", err));
  }
  
  // Delete Note
  function deleteNote(id) {
    fetch(`http://localhost:5000/deleteNote/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
      })
      .catch((err) => console.error("Error deleting note:", err));
  }

  return (
    <>
      <Header />
      <Greet />
      <Time />
      <CreateArea onAdd={addNote} />
      {notes.map((noteItem) => (
        <Note
          key={noteItem._id}
          id={noteItem._id}
          title={noteItem.title}
          content={noteItem.content}
          onDelete={deleteNote}
        />
      ))}
      <Form isRegistered={userIsRegistered} />
      <Footer />
    </>
  );
}

export default App;
