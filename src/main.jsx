//React 
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

//Libraries
import 'bootstrap/dist/css/bootstrap.min.css'

//Scripts
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
