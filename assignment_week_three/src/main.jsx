import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ColorList from './colorList.jsx'

const color_array=['Red', 'Green', 'Blue']

createRoot(document.getElementById('root')).render(
  <ColorList colors={color_array}/>
)
