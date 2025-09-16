import { useState } from "react"

export default function Batsman(){
   const [runs, setRuns] = useState(0)

   const [six, setSixes] = useState(0);

   const addSingle = () =>{
    const updatedRun = runs + 1;
     setRuns(updatedRun);
   }
   const addFour = () => {
    const updatedFour = runs + 4;
    setRuns(updatedFour)
   }

   const addSixes = () => {
    const updatedSix = runs + 6;
    const updatedSixes = six + 1
    setSixes(updatedSixes)
    setRuns(updatedSix)
   }

 return(
    <div>
        <h3>Player: Bangladesh</h3>
        <h2>Total Six : {six}</h2>
        <h1>Score: {runs}</h1>
        <button onClick={addSingle}>singles</button>
        <button onClick={addFour}>Four</button>
        <button onClick={addSixes}>Six</button>
    </div>
 )
}