import React, { useEffect } from 'react'
import AuthBg from '../../components/auth/AuthBg'
import SignupForm from './SignupForm'
import { useAuth } from '../../AuthContext'

const SingupPage = () => {
  const { setIsPremiumUser } = useAuth()

  useEffect(() => {
    const handlePopState = (event) => {
      const currentState = event.state
      const currentUrl = window.location.pathname
      
      if (currentUrl === '/') setIsPremiumUser(false)
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])
  return (
    <div className="flex items-center justify-center w-full h-screen">
      <AuthBg className="">
        <SignupForm />
      </AuthBg>
    </div>
  )
}

export default SingupPage
