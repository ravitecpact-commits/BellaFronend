import React from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { getLocalStorage } from '../lib/utils'

const LoginRoute = () => {
  const isAuthenticated = getLocalStorage('userdata')
  const isPremiumUser = isAuthenticated?.user?.isPremium;

  if (isPremiumUser) return <Navigate to="/" replace />
  return <Outlet />
}

export default LoginRoute
