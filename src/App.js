import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState(""); 
  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>Input Form with Live Preview</h1>

      
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
        style={{
          padding: "10px",
          width: "250px",
          fontSize: "16px",
        }}
      />

      <br /><br />

    
      <button
        onClick={handleClick}
        style={{
          padding: "10px 15px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Click Me
      </button>

      <br /><br />

   
      <h2>Live Preview:</h2>
      <div
        style={{
          padding: "15px",
          border: "1px solid #ccc",
          width: "300px",
          minHeight: "50px",
          textAlign: "left",
        }}
      >
        {text || "Start typing above..."}
      </div>
    </div>
  );
}

export default App;
