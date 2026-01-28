import { useState } from 'react'

import './App.css'

function App() {
          // 0 ,  // 1
  const [count, setCount] = useState(0)
  const [isDarkMode, setIsDarkMode ] = useState(false)
  console.log('out isDarkMode state value is', isDarkMode)
  return (
    <h1>Hello World</h1>
  )
}

export default App

