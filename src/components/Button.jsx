import React from 'react'

function Button(props) {
 
 
   function handleClick()
   {
       alert(props.message);
   }
 
 
 
  return (
    <div
   style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh"
  }}
    >
    <button 
   style={{
    padding: "12px 24px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#4f46e5",
    color: "white",
    cursor: "pointer",
    height:"100px",
    width:"200px",
    borderRadius:"30px"
    
  }}
    onClick={handleClick}>
        Click Me!!!!
    </button>

    </div>
   
  )
}

export default Button
