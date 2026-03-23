import { useState } from "react";
// note useState is a funtion which is come from the 
export default function Counter(){
    const [count, setCount] = useState(0);
    const handleClick=()=>{
const newCount = count+1;
setCount(newCount);
    }
    const counterStyle={
        border:'2px solid yellow'
    }
    return(
        <>
        <div style={counterStyle}>
            <h3>Count: {count} </h3>
            <button onClick={handleClick}>Add </button>
        </div>
        
        
        </>
    )
}