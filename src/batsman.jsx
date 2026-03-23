import { useState } from "react"
export default function Batsman(){
    const [runs, setRuns] = useState(0);
 function handleSingle(){
    const updatedRuns = runs+1;
    setRuns(updatedRuns);
 }
 function handleSingle2(){
    const updatedRuns = runs+2;
    setRuns(updatedRuns);
 }
 function handleSingle4(){
    const updatedRuns = runs+4;
    setRuns(updatedRuns);
 }
 function handleSingle6(){
    const updatedRuns = runs+6;
    setRuns(updatedRuns);
 }
    return(
        <>
        <div>
            <h3>Player: Bangla Bangladeshi </h3>
            <h1>Score: {runs} </h1>
            {
                runs>50 && <p>You score : 50</p>
            }
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleSingle2}>Duble</button>
            <button onClick={handleSingle4}>Four</button>
            <button onClick={handleSingle6}>Six</button>
        </div>
        </>
    )
}