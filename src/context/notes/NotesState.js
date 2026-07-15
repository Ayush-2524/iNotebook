import React, { useState } from "react";
import noteContext from "./noteContext";

const NotesState = (props) => {
  const host = "http://localhost:5000";
  const notesInitial = [];


   const [notes, setNotes] = useState(notesInitial);

   //get all notes
   const getNote = async () => {
    //todo api call

     //API call

    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method:'GET',
      headers:{
        'Content-Type':'application/json',
        'auth-token':localStorage.getItem('auth-token')
      }
    });
    const notes = await response.json();
    //console.log(notes);
    setNotes(notes);
  }

  //add a  note
  const addNote = async (title, description, tag) => {
    const response = await fetch(`${host}/api/notes/addnote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('auth-token'),
      },
      body: JSON.stringify({ title, description, tag }),
    });

    const savedNote = await response.json();
    if (response.ok) {
      setNotes((prevNotes) => prevNotes.concat(savedNote));
    }
    return savedNote;
  };

  // delete a note
  const deleteNote =async (id) => {
    //todo api call
    const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('auth-token'),
      }
    });
    const json = await response.json();
    console.log(json);


    console.log("Deleting the note with id " + id);
    setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
  };






  //edit a note
  const editNote = async (id, title, description, tag) => {
    //API call
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token": localStorage.getItem('auth-token'),
      },
      body: JSON.stringify({ title, description, tag }),
    });

    await response.json();

    //logic to edit in client
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note._id === id ? { ...note, title, description, tag } : note
      )
    );
  };

 
  return (
    <noteContext.Provider value={{ notes, addNote, deleteNote,editNote ,getNote}}>
      {props.children}
    </noteContext.Provider>
  );
};

export default NotesState;
