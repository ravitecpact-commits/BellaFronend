import React from 'react'
import { QueryClient, useMutation, useQueryClient } from 'react-query'
import { axiosInstance } from '../../lib/axios';


const useUpdateUserPreferance = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => {
      return axiosInstance.put('preference/update', data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-preference'])
    }
  })
}

export default useUpdateUserPreferance