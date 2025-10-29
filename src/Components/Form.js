import React, { useState } from "react";

//props
function Form(props){
  //hooks
  const[name,setName]=useState("")
  const[headingText, setHeadingText]=useState("");
  const[isMouseOver, setMouseOver]=useState(false);
  
  //event handling
  function handleChange(event){
    setName(event.target.value);
   
  }
  function handleClick(event){
    setHeadingText(name)
    event.preventDefault();
  }

  function handleMouseOver(){
    setMouseOver(true);

  }
  function handleMouseOut(){
    setMouseOver(false);

  }

    return(
        <div className="form">
      <form className="form" onSubmit={handleClick}>
        <h1>Hello {headingText}!</h1>
        <input onChange={handleChange}
        type="text" placeholder="Username" value={name}/>
        <input type="password" placeholder="Password"/>
        <button type="submit"
        style={{ backgroundColor: isMouseOver ?  "rgb(160, 158, 7)":"rgb(238, 234, 13)" }}
        
        onMouseOver={handleMouseOver} 
        onMouseOut={handleMouseOut}>
          {props.isRegistered ? "Login" : "Register"}</button>
      </form>
      </div>
    );
}
export default Form;