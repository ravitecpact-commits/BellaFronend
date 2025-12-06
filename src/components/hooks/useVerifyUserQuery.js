import React from 'react'
import { axiosInstance } from '../../lib/axios'
import { useQuery } from 'react-query'

const useVerifyUserQuery = (token, setIsVerifiedUser) => {
  return useQuery({
    queryFn: () => axiosInstance.get('check-auth'),
    queryKey: ['isVerifieduser', token],
    enabled: !!token,
    onSuccess: (data) => {
      if (data.data?.authenticated) setIsVerifiedUser(true)
      else {
        setIsVerifiedUser(false);
        localStorage.clear();
        window.location.reload();
      }
    },
    onError: (data) => {
      console.error({ data })
      setIsVerifiedUser(false);
      localStorage.removeItem('userdata');
      localStorage.removeItem('sessionid-bella');
      window.location.reload();
    },
  })
}

export default useVerifyUserQuery
