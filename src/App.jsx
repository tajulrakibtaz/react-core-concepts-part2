import Counter from './counter'
import Batsman from './batsman'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
function hindleClick(){
  alert("clicked");
}
const handleClick3=()=>{
  alert('clicked 3 ')
}

  return (
    <>
    <h1>Vite + React</h1>
    <Counter></Counter>
    <Batsman></Batsman>
    <button onClick={hindleClick}>Click me </button>
    <button onClick={handleClick3}>Click me </button>
    <button onClick={function hindleClick2(){
      alert("clicked me 2")
    }}>Click me </button>
    </>
  )
}

export default App
