import React from "react";
//import  { useContext } from "react";
//import noteContext from "../context/notes/noteContext";
import { Notes } from "./Notes";
// import AddNote from "./AddNote";
import { useState } from "react";

export const Home = (props) => {
  const { showAlert } = props;

  return (
    <div>

      <Notes showAlert={showAlert}/>
    </div>
  );
};

export default Home;
