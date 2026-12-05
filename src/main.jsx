import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './index.css'
import App from './App.jsx'
import { ContactContextProvider } from './Context/ContactContext.jsx'
import { AuthContextProvider } from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthContextProvider>
      <ContactContextProvider>
        <App />
      </ContactContextProvider>
    </AuthContextProvider>
  </BrowserRouter>
)
