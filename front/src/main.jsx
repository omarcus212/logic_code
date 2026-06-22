import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ChallengeProvider } from './context/ChallengeContext';
import { MainPage } from './pages/MainPage.jsx'
import './App.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChallengeProvider>
      <MainPage />
    </ChallengeProvider>
  </StrictMode>,
)