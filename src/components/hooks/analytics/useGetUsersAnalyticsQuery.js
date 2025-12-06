import React from 'react'
import { useQuery } from 'react-query'
import { axiosInstance } from '../../../lib/axios'

const useGetUsersAnalyticsQuery = (state) => {
  const paramsValueArray = Object.keys(state).map((key) => {
    return state[key]
  })
  return useQuery({
    queryFn: () => axiosInstance.get('users-analytics', { params: { ...state } }),
    queryKey: ['USERS_ANALYTICS', ...paramsValueArray],
  })
}

export default useGetUsersAnalyticsQuery
