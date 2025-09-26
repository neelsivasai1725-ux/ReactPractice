import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ParentCounter from './parent'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="App">
      <ParentCounter index={1} value={2}/>
    </div>
  )
}

export default App
