import React from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { getLocalStorage } from '../lib/utils'

const ProtectedRoute = () => {
  const isAuthenticated = getLocalStorage('userdata')
  const navigate = useNavigate()

  console.log({ isAuthenticated })

  if (!isAuthenticated || isAuthenticated === null) return <Navigate to="/login" replace />
  return <Outlet />
}

export default ProtectedRoute
