import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Journal from './pages/Journal.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import LessonPage from './lesson/LessonPage.jsx'
import ExercisesPage from './lesson/ExercisesPage.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/lezione/38" element={<LessonPage />} />
        <Route path="/lezione/38/esercizi" element={<ExercisesPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
