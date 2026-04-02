import { useState } from 'react'
import SplashScreen from './components/SplashScreen'
import Desktop from './components/Desktop'
import './App.css'

function App() {
  const [showDesktop, setShowDesktop] = useState(false)

  const handleStart = () => {
    setShowDesktop(true)
  }

  return (
    <div className="app">
      {!showDesktop ? (
        <SplashScreen onStart={handleStart} />
      ) : (
        <Desktop />
      )}
    </div>
  )
}

export default App
