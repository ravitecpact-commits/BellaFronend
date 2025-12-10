import React from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { getLocalStorage } from '../lib/utils'

const LoginRoute = () => {
  const isAuthenticated = getLocalStorage('userdata')
  const isPremiumUser = isAuthenticated?.user?.isPremium;

  // Only redirect premium users, regular users can access login/signup pages
  // Don't redirect all authenticated users to avoid double redirects
  if (isPremiumUser) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}

export default LoginRoute
