import React, { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/login'
import SignupPage from './pages/signup'
import ChatPage from './components/chat-page'
import AboutUs from './components/aboutus'
import LoginRoute from './routes/LoginRoute'
import ProtectedRoute from './routes/ProtectedRoute'
import PrivacyPolicy from './pages/privacy-policy'
import Dashboard from './components/Dashboard'

const PremiumUserRoutes = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  console.log({ isAuthenticated }, "isPremiumUser")
  return (
    <Routes>
      {!isAuthenticated && (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
        <Route element={<LoginRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
        <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/" element={<ChatPage isPremiumUser={true} />} />
        </Route>
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
  )
}

export default PremiumUserRoutes