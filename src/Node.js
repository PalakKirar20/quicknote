import React from "react";

function Note({ text, deleteNote }) {
  return (
    <div className="note">
      <p>{text}</p>
      <button onClick={deleteNote}>Delete</button>
    </div>
  );
}

export default Note;