import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '.\/index.css'
import AktywnaLekcja from './Aktualizacja_stanu_na_bazie_poprzedniej_wartosci.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AktywnaLekcja />
  </StrictMode>,
)
