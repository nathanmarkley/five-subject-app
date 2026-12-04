import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import UnsupportedBrowser from './UnsupportedBrowser.jsx'
import SunsetBanner from './SunsetBanner.jsx'
import SunsetScreen from './SunsetScreen.jsx'
import { hasShutDown } from './sunset.js'
import './index.css'

const supportsFolders = 'showDirectoryPicker' in window

function Root() {
  if (hasShutDown()) return <SunsetScreen />
  if (!supportsFolders) return <UnsupportedBrowser />
  return (
    <div className="sunset-wrap">
      <SunsetBanner />
      <App />
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
