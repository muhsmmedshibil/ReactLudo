import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Ludo } from './Pages/Lodu'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Ludo/>
    </>
  )
}

export default App
