import './App.css'
import Batsman from './batsman'


function App() {
function handleClick (){
  alert("Clicked")
}

const handleClick2 = () =>{
  alert('click 2nd btn')
}

const handlePlus = (num)=> {
  const newNumber = num + 10;
  alert(newNumber)
}
  return (
    <>
      <h2>Vite + React</h2>
      <Batsman></Batsman>
   
{/* 
      <button onClick={handleClick}>Click Me</button> <br />
      <button onClick={handleClick2}>Click Me 2</button> <br />
      <button onClick={() => alert('click-4- using inline arrow function')}>Click Me 3</button> <br />
      <button onClick={() => handlePlus(10)}>CLick Me 4</button> */}
    </>
  );
}

export default App;
