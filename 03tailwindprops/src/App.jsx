import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Card from './components/Card'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  let myObj = {
    name: "Abhinav",
    age: 21
  }

  return (
    <>
      <h2 className='bg-green-400 text-black p-4 rounded-xl'>Tailwind Test</h2>
      <Card cardname="cardsample" btnText = "click me" />
      <Card cardname="abhinav" btnText = "visit me" />
    </>
  )
}

export default App
