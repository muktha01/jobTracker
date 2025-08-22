import { useState } from 'react'
import './App.css'
import JobTracker from './JobTracker'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <JobTracker />
    </>
  )
}

export default App
