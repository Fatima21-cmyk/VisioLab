import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import SubjectView from './pages/SubjectView'
import ChapterView from './pages/ChapterView'
import TopicView from './pages/TopicView'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/subject/:id" element={<SubjectView />} />
        <Route path="/chapter/:id" element={<ChapterView />} />
        <Route path="/topic/:id" element={<TopicView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
