import { useState } from "react"


export default function Textforms(props) {
    const handleupclick = ()=>{
        console.log("button was clicked" + text);
        let  newText = text.toUpperCase();
        setText(newText);
        props.showAlert("converted to Uppercase!", "sucess")
    }

        const handlelowclick = ()=>{
        console.log("button was clicked" + text);
        let  newText = text.toLowerCase();
        setText(newText);
        props.showAlert("converted to Lowercase!", "sucess")

    }
        const handleonchange = (event)=>{
        console.log("unchanged");
        setText(event.target.value);
    }
    const[text, setText] = useState('Enter text here');
  return (
    <>
    <div className="container"  style={{color: props.mode === 'light'?'black':'white'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
            <textarea className="form-control" value= {text} onChange={handleonchange} style={{backgroundColor: props.mode === 'dark'? 'grey': 'white', color: props.mode === 'dark'? 'white': 'black'}}  id="myBox" rows="8"></textarea>
        </div>
        <button  className="btn btn-primary mx-2" onClick={handleupclick}>Convert to uppercase</button>
         <button  className="btn btn-primary mx-2" onClick={handlelowclick}>Convert to lowercase</button>
  </div>
  <div className="container my-3"  style={{color: props.mode === 'dark'?'white':'black'}}>
    <h2>your text summary</h2>
    <p>{text.split(" ").filter(word => word.trim() !== "").length} words and {text.length} Characters</p> 
    <p>{0.008 * text.split(" ").length} minutes read</p>
  </div>
  </>
  )
}
