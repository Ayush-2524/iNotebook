import React, { useState } from "react";
import noteContext from "./noteContext";

const NotesState = (props) => {
  const host = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";
  const notesInitial = [
    { _id: "1", title: "Welcome", description: "This is your first note.", tag: "general", date: new Date().toISOString() },
    { _id: "2", title: "Shopping", description: "Buy milk and bread.", tag: "personal", date: new Date().toISOString() },
    { _id: "3", title: "Ideas", description: "Build a small dashboard for notes.", tag: "work", date: new Date().toISOString() },
    { _id: "4", title: "Reminder", description: "Call the dentist this week.", tag: "personal", date: new Date().toISOString() },
    { _id: "5", title: "Plan", description: "Prepare the demo for Friday.", tag: "work", date: new Date().toISOString() },
    { _id: "6", title: "Travel", description: "Book the train ticket.", tag: "travel", date: new Date().toISOString() },
  ];

  const getAuthToken = () => localStorage.getItem("auth-token") || "";
  const [notes, setNotes] = useState(notesInitial);

  const getNote = async () => {
    const token = getAuthToken();
    if (!token) {
      setNotes(notesInitial);
      return [];
    }

    try {
      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch notes");
      }

      const fetchedNotes = await response.json();
      setNotes(Array.isArray(fetchedNotes) ? fetchedNotes : []);
      return fetchedNotes;
    } catch (error) {
      console.error(error);
      setNotes(notesInitial);
      return [];
    }
  };

  const addNote = async (title, description, tag) => {
    const token = getAuthToken();
    if (!token) {
      const fallbackNote = { _id: Date.now().toString(), title, description, tag };
      setNotes((prevNotes) => prevNotes.concat(fallbackNote));
      return fallbackNote;
    }

    try {
      const response = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify({ title, description, tag }),
      });

      const savedNote = await response.json();
      if (response.ok) {
        setNotes((prevNotes) => prevNotes.concat(savedNote));
      }
      return savedNote;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const deleteNote = async (id) => {
    const token = getAuthToken();
    if (!token) {
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
      return { success: true };
    }

    try {
      await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });
    } catch (error) {
      console.error(error);
    }

    setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
    return { success: true };
  };

  const editNote = async (id, title, description, tag) => {
    const token = getAuthToken();
    if (!token) {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note._id === id ? { ...note, title, description, tag } : note
        )
      );
      return { success: true };
    }

    try {
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify({ title, description, tag }),
      });

      if (response.ok) {
        const updated = await response.json();
        const notePayload = updated.note || updated;
        setNotes((prevNotes) =>
          prevNotes.map((note) =>
            note._id === id
              ? {
                  ...note,
                  title: notePayload.title || title,
                  description: notePayload.description || description,
                  tag: notePayload.tag || tag,
                }
              : note
          )
        );
      }
    } catch (error) {
      console.error(error);
    }

    return { success: true };
  };

  return (
    <noteContext.Provider value={{ notes, addNote, deleteNote, editNote, getNote }}>
      {props.children}
    </noteContext.Provider>
  );
};

export default NotesState;
