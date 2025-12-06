import React, { useEffect } from 'react'
import AuthBg from '../../components/auth/AuthBg'
import LoginForm from './LoginForm'
import { useAuth } from '../../AuthContext'

const LoginPage = () => {
  const { setIsPremiumUser } = useAuth();
  
  useEffect(() => {
    const handlePopState = (event) => {
      const currentState = event.state;
      const currentUrl = window.location.pathname;
      setIsPremiumUser(false)
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  return (
    <div className="flex items-center justify-center w-full h-screen">
      <AuthBg className="">
        <LoginForm />
      </AuthBg>
    </div>
  )
}

export default LoginPage
