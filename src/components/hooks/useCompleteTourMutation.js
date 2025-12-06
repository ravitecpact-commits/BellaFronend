import React from 'react'
import { useMutation } from 'react-query'
import { axiosInstance } from '../../lib/axios'

const useCompleteTourMutation = () => {
  return useMutation({
    mutationFn: () => {
      return axiosInstance.put('user/update', {tourguide: true})
    },
  })
}

export default useCompleteTourMutation