import React, { useState, useEffect } from 'react'
import { X } from '@phosphor-icons/react'
import { GenderFemale, GenderMale } from '@phosphor-icons/react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn, getLocalStorage } from '../../lib/utils'
import { axiosInstance, setInstanceToken } from '../../lib/axios'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../AuthContext'
import { inputGradientStyle } from '../../pages/login/LoginForm'
import { BackgroundGradient } from '../ui/backgrond-gradient'
import BellaLogo from '../../assets/logo.png'

const signUpSchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
  dob: z.string().min(1, 'Date of Birth is required'),
  gender: z.enum(['male', 'female', 'other'], {
    message: 'Gender selection is required',
  }),
})

const SignupModal = ({ isOpen, onClose }) => {
  const [selectedGender, setSelectedGender] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    handleSubmit,
    register,
    formState: { errors },
    setValue,
    reset,
  } = useForm({
    resolver: zodResolver(signUpSchema),
  })

  const navigate = useNavigate()
  const { setUser } = useAuth()

  const handleFormSubmit = async (data) => {
    try {
      setIsLoading(true)
      const response = await axiosInstance.post('/auth/signup', data)
      console.log('Signup successful:', response.data)
      setUser(response.data)

      const userdata = getLocalStorage('userdata')
      localStorage.setItem(
        'userdata',
        JSON.stringify(userdata ? { ...userdata, user: { ...userdata.user, isPremium: true } } : response.data),
      )
      if (response.data.sessionId) localStorage.setItem('sessionid-bella', response.data.sessionId)
      if (response.data?.token) {
        setInstanceToken(response.data.token)
      }
      
      toast.success('Signup successful!')
      reset()
      onClose()
      navigate('/')
    } catch (error) {
      console.error('Signup failed:', error.response?.data || error.message)
      
      // Check if user already exists (email already registered)
      const errorMessage = error.response?.data?.message || error.message || ''
      const isEmailExists = 
        errorMessage.toLowerCase().includes('email already exists') ||
        errorMessage.toLowerCase().includes('user already exists') ||
        errorMessage.toLowerCase().includes('already registered')
      
      if (isEmailExists) {
        // User is already registered, show alert and redirect to home page
        reset()
        onClose()
        toast.warning('You Are registered User, Please Login', {
          autoClose: 2000
        })
        // Navigate to home page after showing the toast
        setTimeout(() => {
          navigate('/')
          // Fallback: use window.location if navigate doesn't work
          if (window.location.pathname !== '/') {
            window.location.href = '/'
          }
        }, 2000)
      } else {
        // Other errors
        toast.error(errorMessage || 'Signup failed')
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (isOpen) {
      const userData = getLocalStorage('userdata')
      if (userData?.user) {
        setValue('name', userData?.user?.name)
        setValue('email', userData?.user.email)
        setValue('dob', userData?.user.dob)
        setValue('gender', userData?.user.gender)
        setSelectedGender(userData?.user.gender)
      }
    } else {
      reset()
      setSelectedGender(null)
    }
  }, [isOpen, setValue, reset])

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-[100] w-screen h-screen bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose} />
      
      <div className='fixed inset-0 max-sm:overflow-auto z-[101] max-sm:pb-10 max-sm:pt-20'>
        <div className="scale-[.85] md:scale-75 2xl:scale-100 inset-0 flex items-center md:items-center justify-center w-screen h-screen z-[100]">
          <BackgroundGradient
            containerClassName={'relative z-20'}
            className="z-20 p-7 md:p-9 w-full md:min-w-[30rem] max-w-2xl rounded-[22px] overflow-auto bg-gradient-to-br from-black via-black/90 to-black/70 max-h-[90vh]"
          >
            <X
              onClick={onClose}
              className="absolute w-6 h-6 p-1 text-white rounded-lg cursor-pointer top-4 right-4 hover:bg-white/20"
            />

            <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5 text-white">
              <div className="mb-6">
                <img src={BellaLogo} alt="BellaLogo" className="w-32 sm:w-36 mx-auto mb-4" />
                <h1 className="text-3xl font-semibold text-center">Create Profile</h1>
                <p className="text-white/70 text-center mt-2">Create your profile, enjoy your journey with Be-lla.</p>
              </div>

              <div className="space-y-5">
                {/* Name Field */}
                <div className="relative">
                  <label className="block mb-2">Name</label>
                  <input {...register('name')} style={inputGradientStyle} className="w-full" />
                  {errors.name && <p className="absolute text-sm text-red-500 -bottom-5">{errors.name.message}</p>}
                </div>

                {/* Email Field */}
                <div className="relative">
                  <label className="block mb-2">Email</label>
                  <input {...register('email')} style={inputGradientStyle} type="email" className="w-full" />
                  {errors.email && <p className="absolute text-sm text-red-500 -bottom-5">{errors.email.message}</p>}
                </div>

                {/* Date of Birth */}
                <div className="relative">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="mb-2 block">Date of Birth</label>
                      <input {...register('dob')} style={inputGradientStyle} type="date" className="w-full" />
                      {errors.dob && <p className="absolute text-sm text-red-500 -bottom-5">{errors.dob.message}</p>}
                    </div>
                    {/* Gender */}
                    <div className="relative">
                      <label className="mb-2 block">Gender</label>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-2">
                          <input type="radio" value="male" {...register('gender')} className="hidden" />
                          <span
                            className={cn('flex items-center gap-2 cursor-pointer', {
                              '!bg-[#00A2DD] !outline-offset-1 !outline': selectedGender === 'male',
                            })}
                            style={inputGradientStyle}
                            onClick={() => setSelectedGender('male')}
                          >
                            <GenderMale size={30} className="text-[#00A2DD]" />
                          </span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" value="female" {...register('gender')} className="hidden" />
                          <span
                            className={cn('flex items-center gap-2 cursor-pointer', {
                              '!bg-[#DC02E0] !outline-offset-1 !outline': selectedGender === 'female',
                            })}
                            style={inputGradientStyle}
                            onClick={() => setSelectedGender('female')}
                          >
                            <GenderFemale size={30} className="text-[#DC02E0]" />
                          </span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="radio" value="other" {...register('gender')} className="hidden" />
                          <span
                            className={cn('flex items-center gap-2 cursor-pointer', {
                              '!bg-[#00A2DD] !outline-offset-1 !outline': selectedGender === 'other',
                            })}
                            style={inputGradientStyle}
                            onClick={() => setSelectedGender('other')}
                          >
                            Other
                          </span>
                        </label>
                      </div>
                      {errors.gender && <p className="absolute text-sm text-red-500 -bottom-5">{errors.gender.message}</p>}
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="relative">
                  <label className="block mb-2">Password</label>
                  <input {...register('password')} style={inputGradientStyle} type="password" className="w-full" />
                  {errors.password && <p className="absolute text-sm text-red-500 -bottom-5">{errors.password.message}</p>}
                </div>
              </div>

              <p className="text-[#888888] pt-4 text-sm">
                By Continuing, you agree to our{' '}
                <a href="/about-us" target="_blank" className="text-[#6BC0E8] cursor-pointer hover:underline">
                  Terms of Use
                </a>{' '}
                &{' '}
                <a
                  href="https://values.snap.com/privacy/privacy-policy#:~:text=Our%20Audience&text=In%20addition%2C%20we%20may%20also,under%20the%20age%20of%2018"
                  target="_blank"
                  className="text-[#6BC0E8] cursor-pointer hover:underline"
                >
                  Privacy Policy
                </a>
              </p>

              <button
                type="submit"
                className="w-full p-3 mt-5 transition-all duration-150 border rounded-md bg-gradient-to-r from-[#5BD7A9] via-[#65C7DD] via-[#86A7FA] to-[#CC84FF] group"
                disabled={isLoading}
              >
                <span className="group-hover:scale-150">{isLoading ? 'Loading...' : 'Sign Up'}</span>
              </button>
              
              <p className="mt-4 text-sm text-center">
                Already a member?{' '}
                <button
                  type="button"
                  onClick={onClose}
                  className="text-[#6BC0E8] cursor-pointer hover:underline"
                >
                  Login
                </button>
              </p>
            </form>
          </BackgroundGradient>
        </div>
      </div>
    </>
  )
}

export default SignupModal

