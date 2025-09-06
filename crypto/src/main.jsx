import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import Coincontext from './context/Coincontext.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'; 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Coincontext>
       <App />
    </Coincontext>
   
    </BrowserRouter>
    
  </StrictMode>,
)
