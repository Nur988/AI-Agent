import React from "react";

export default function InputBox() {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh"
          
        }}
      >
        <input
          type="text"
          placeholder="Type something..."
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "20px",
            border: "3px solid #ccc",
            height:"500px",
            width:"500px"
          }}
        />
      </div>
    );
  }
  