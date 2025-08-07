import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Meals from './Meals'
import './meals.css';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Meals />
    
  </StrictMode>,
)
