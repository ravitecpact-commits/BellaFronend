/* eslint-disable react-hooks/exhaustive-deps */
import {  useLayoutEffect, useState } from 'react'
import ChatPage from './components/chat-page'
import AboutUs from './components/aboutus'
import CookieConsent from './components/cookie-consent'
import { Routes, Route, Navigate } from 'react-router-dom'
import { getLocalStorage } from './lib/utils'
import Disclaimer from './components/disclaimer'
import PremiumUserRoutes from './PremiumUserRoutes'
import { useAuth } from './AuthContext'
import PrivacyPolicy from './pages/privacy-policy'
import BrazilPrivacy from './pages/privacy-policy/brazil-policy'
import CanadaPrivacy from './pages/privacy-policy/canada-policy'
import EuropePrivacy from './pages/privacy-policy/europe-policy'
import MexicoPrivacy from './pages/privacy-policy/mexico-policy'
import KoreaPrivacy from './pages/privacy-policy/Skorea-policy'
import TurkeyPrivacy from './pages/privacy-policy/turkey-policy'
import USPrivacy from './pages/privacy-policy/unitedState-policy'
import Dashboard from './components/Dashboard'
import { getUTMParams } from "./lib/utils";
import LoginPage from './pages/login'
import SignupPage from './pages/signup'
import LoginRoute from './routes/LoginRoute'



function App() {
  const {isPremiumUser, setIsPremiumUser, user} = useAuth()
  // Disable disclaimer popup on initial page - set to accepted by default
  const [isDisClaimerAccepted, setIsDisClaimerAccepted] = useState(
    () => {
      // Always accept disclaimer on initial page load (disable popup)
      localStorage.setItem('disclaimer-accepted', 'true')
      return true
    },
  )
  const [isCookieConsent, setIsCookieConsent] = useState(() => localStorage.getItem('cookie-consent') ?? false)

  const utmData = getUTMParams();
  
  localStorage.setItem("utm_data", JSON.stringify(utmData));

  const handleDisclaimerAccept = () => {
    setIsDisClaimerAccepted(true)
    localStorage.setItem('disclaimer-accepted', 'true')
  }

  const handleCookieConsent = () => {
    localStorage.setItem('cookie-consent', 'true')
    setIsCookieConsent(true)
  }

  useLayoutEffect(() => {
    const premiumUser = getLocalStorage('userdata')?.user?.isPremium;
    if(premiumUser) {
      setIsPremiumUser(premiumUser);
    }
    
    // If user is logged in (from context or localStorage), ensure disclaimer is accepted
    const userdata = user || getLocalStorage('userdata')
    if (userdata && !isDisClaimerAccepted) {
      setIsDisClaimerAccepted(true)
      localStorage.setItem('disclaimer-accepted', 'true')
    }
  }, [user, isDisClaimerAccepted])

  return isDisClaimerAccepted ? (
    <>
      {isPremiumUser ? (
        <PremiumUserRoutes />
      ) : (
        <>
          {!isCookieConsent && <CookieConsent onClick={handleCookieConsent} />}
          <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path='/privacy-policy' element={<PrivacyPolicy />} />
            <Route path="/privacy-policy/brazil" element={<BrazilPrivacy />} />
            <Route path="/privacy-policy/canada" element={<CanadaPrivacy />} />
            <Route path="/privacy-policy/europe" element={<EuropePrivacy />} />
            <Route path="/privacy-policy/mexico" element={<MexicoPrivacy />} />
            <Route path="/privacy-policy/korea" element={<KoreaPrivacy />} />
            <Route path="/privacy-policy/turkey" element={<TurkeyPrivacy />} />
            <Route path="/privacy-policy/united-states" element={<USPrivacy />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route element={<LoginRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </>
      )}
    </>
  ) : (
    <Disclaimer onAccept={handleDisclaimerAccept} />
  )
}

export default App
