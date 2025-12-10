/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react'
import { GenderFemale, GenderMale } from '@phosphor-icons/react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn, getLocalStorage } from '../../lib/utils'
import { axiosInstance, setInstanceToken } from '../../lib/axios'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../AuthContext'
import { inputGradientStyle } from '../login/LoginForm'

const signUpSchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters' }),
  dob: z.string().min(1, 'Date of Birth is required'),
  gender: z.enum(['male', 'female', 'other'], {
    message: 'Gender selection is required',
  }),
})

const SignupForm = () => {
  const [selectedGender, setSelectedGender] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    handleSubmit,
    register,
    formState: { errors },
    getValues,
    setValue,
  } = useForm({
    resolver: zodResolver(signUpSchema),
  })

  const navigate = useNavigate()
  const { setUser } = useAuth()

  // const handleFormSubmit = async (data) => {
  //   console.log('Form Data:', data)
  // }

  const handleFormSubmit = async (data) => {
    try {
      setIsLoading(true)
      
      // Try to register the user
      const response = await axiosInstance.post('/auth/signup', data)
      console.log('Signup successful:', response)
      
      // Handle response - axios interceptor may return data directly or nested
      const responseData = response?.data || response
      if (!responseData) {
        throw new Error('Invalid response from server')
      }
      
      console.log('Signup response data:', responseData)
      setUser(responseData)

      // Store token or user data if required
      const userdata = getLocalStorage('userdata')
      localStorage.setItem(
        'userdata',
        JSON.stringify(userdata ? { ...userdata, user: { ...userdata.user, isPremium: true } } : responseData),
      )
      
      // Check for sessionId in different possible locations
      const sessionId = responseData?.sessionId || responseData?.user?.sessionId || responseData?.data?.sessionId
      if (sessionId) {
        localStorage.setItem('sessionid-bella', sessionId)
      }
      
      // Check for token in different possible locations
      const token = responseData?.token || responseData?.data?.token
      if (token) {
        setInstanceToken(token)
      }
      
      toast.success('Registration successful!')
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

  console.log({ selectedGender })

  useEffect(() => {
    const userData = getLocalStorage('userdata')
    if (userData?.user) {
      setValue('name', userData?.user?.name)
      setValue('email', userData?.user.email)
      setValue('dob', userData?.user.dob)
      setValue('gender', userData?.user.gender)
      setSelectedGender(userData?.user.gender)
    }
  }, [])

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="absolute left-[50%] z-40 flex-1 w-full md:w-3/5 h-full gap-2 -translate-x-1/2 top-[55%] md:top-[50%] -translate-y-1/2 md:-translate-y-1/2 space-y-2 text-white scale-[0.90]"
    >
      <h1 className="text-4xl font-semibold">Create Profile</h1>
      <p className="text-white/70 ms-[0.15rem] pb-5">Create your profile, enjoy your journey with Be-lla.</p>

      <div className="mt-10 space-y-5">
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
              <label className="mb-2">Date of Birth</label>
              <input {...register('dob')} style={inputGradientStyle} type="date" className="w-full" />
              {errors.dob && <p className="absolute text-sm text-red-500 -bottom-5">{errors.dob.message}</p>}
            </div>
            {/* Gender */}
            <div className="relative">
              <label className="mb-2">Gender</label>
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

      <p className="text-[#888888] pt-7 pb-4">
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
        // style={{
        //   background:
        //     "linear-gradient(90deg, #5BD7A9 0%, #65C7DD 27.5%, #86A7FA 70.5%, #CC84FF 100%)",
        // }}
        disabled={isLoading}
      >
        <span className="group-hover:scale-150">{isLoading ? 'Loading...' : 'Sign Up'}</span>
      </button>
      <p className="mt-4 text-sm text-center">
        Already a member?{' '}
        <Link to="/login" className="text-[#6BC0E8] cursor-pointer hover:underline">
          Login
        </Link>
      </p>
    </form>
  )
}

export default SignupForm
