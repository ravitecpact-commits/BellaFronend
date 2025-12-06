import React from 'react'
import { useQuery } from 'react-query'
import { axiosInstance } from '../../lib/axios';

const useGetUserPreference = () => {
  return useQuery({
    queryFn: () => axiosInstance.get("preference"),
    queryKey: ["user-preference"],
  });
}

export default useGetUserPreference