import React from "react";
import noteContext from "../context/notes/noteContext";
import { useContext } from 'react';

const NoteItem = (props) => {
  const context=useContext(noteContext);
  const { deleteNote } = context;
  const { note,updateNote } = props;
  return (
    <div className="col-md-3">
      {/* {note.title}
      <p>{note.description}</p> */}
      <div className="card my-3" >
        <div className="mx-3 d-flex align-items-center my-2">
          <h5 className="card-title">{note.title}</h5>
          <button
            type="button"
            className="btn btn-link p-0 mx-2"
            onClick={() => {
              deleteNote(note._id);
              props.showAlert("Note deleted successfully", "success");
            }}
            aria-label="delete note"
          >
            <i className="far fa-trash-alt"></i>
          </button>
          <button
            type="button"
            className="btn btn-link p-0"
            onClick={() => updateNote(note)}
            aria-label="edit note"
          >
            <i className="far fa-edit"></i>
          </button>

        </div>
        <div className="card-body">
          <p className="card-text">{note.description} </p>
        </div>
      </div>
    </div>
  );
};

export default NoteItem;
