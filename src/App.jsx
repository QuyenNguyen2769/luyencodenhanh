import { useState } from 'react'
import Users from './components/Users'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='container'>
      <Users/>
      </div>
    </>
  )
}

export default App
