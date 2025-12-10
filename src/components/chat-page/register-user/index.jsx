import React, { useEffect, useState } from 'react'
import { BackgroundGradient } from '../../ui/backgrond-gradient'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import BellaLogo from '../../../assets/logo.png'
import { Button } from '../../ui/moving-border'

import { useForm } from 'react-hook-form'
import { Label } from '../../ui/label'
import { Input, LabelInputContainer } from '../../ui/input'
import { useMutation, useQuery } from 'react-query'
import { axiosInstance, setInstanceToken } from '../../../lib/axios'
import Spin from '../../ui/spin'
import { v4 as uuidv4 } from 'uuid'
import { toast } from 'react-toastify'
import { GenderFemale, GenderMale, X } from '@phosphor-icons/react'
import { cn } from '../../../lib/utils'
import { useAuth } from '../../../AuthContext'
import { useTour } from '../../tour/TourProvider'

import { Link, useNavigate } from 'react-router-dom'
import { Checkbox, Divider } from 'antd'
import Cookies from 'universal-cookie'
import { getLocalStorage } from '../../../lib/utils'

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(3, { message: 'Name must be at least 3 characters' }),
  dob: z.string().min(1, 'Date of Birth required'),
  gender: z.enum(['male', 'female', 'other'], {
    message: 'Gender selection required',
  }),
  // recaptchaToken: z.string().min(1, 'Please, verify you are not a robot'),
})

const RegisterUser = ({ onRegister, onClose }) => {
  // Early return if onClose is not provided (safety check)
  if (!onClose) return null
  
  const [selectedGender, setSelectedGender] = useState(null)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })
  const { aboutUsRef, settingsRef } = useTour()


  const {
    data,
    isLoading,
    mutateAsync: getUser,
    isError,
  } = useMutation({
    mutationFn: (payload) => axiosInstance.post('auth/create-profile', payload),
  })

  const { mutateAsync: textChat } = useMutation({
    mutationFn: (payload) => axiosInstance.post(`talk/giveupdate`, payload),
  })
  const { setUser, setIsPremiumUser } = useAuth()

  const cookie = new Cookies()

  // useEffect(() => {
  //   if(!process.env.NODE_ENV || process.env.NODE_ENV === 'development') return
  //   if (window.grecaptcha) {
  //     window.grecaptcha.render('recaptcha', {
  //       sitekey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
  //       callback: (token) => {
  //         setValue('recaptchaToken', token)
  //         clearErrors('recaptchaToken')
  //       },
  //       'expired-callback': () => setValue('recaptchaToken', ''),
  //     })
  //   }
  // }, [])

  const onSubmit = async (data) => {
    // Check if user is already registered before submitting
    const existingUserData = getLocalStorage('userdata')
    if (existingUserData && existingUserData.user && existingUserData.token) {
      // User is already registered and has valid token, navigate to home page
      onRegister()
      navigate('/')
      return
    }

    console.log({ data })
    try {
      const res = await getUser(data)
      // Axios interceptor returns response.data directly, so res is already the data object
      console.log('Response from backend:', res)
      
      // Check if response indicates email already exists
      if (res?.message === 'Email already exists' || res?.message?.toLowerCase().includes('already exists')) {
        // User is already registered, show alert and redirect to home page
        toast.warning('You Are registered User, Please Login', {
          autoClose: 2000
        })
        // Navigate to home page after showing the toast
        setTimeout(() => {
          onRegister()
          navigate('/')
          // Fallback: use window.location if navigate doesn't work
          if (window.location.pathname !== '/') {
            window.location.href = '/'
          }
        }, 2000)
        return
      }
      
      // New user registration successful
      localStorage.setItem('sessionid-bella', res.sessionId)
      setInstanceToken(res.token)
      setUser(res)
      localStorage.setItem('userdata', JSON.stringify(res))
      localStorage.setItem('user-theme', 'living-room')
      cookie.set('userdata', JSON.stringify(res), { path: '/' })
      if (res?.message !== 'Email already exists') {
        await textChat({ sessionId: res.sessionId, message: `My name is ${data.name}` })
      }
      console.log({ res })
      // Navigate to home page after successful registration
      onRegister()
      navigate('/')
    } catch (error) {
      console.log({ error })
      
      // Check if error indicates user already exists
      const errorMessage = error?.response?.data?.message || error?.message || ''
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
          onRegister()
          navigate('/')
          // Fallback: use window.location if navigate doesn't work
          if (window.location.pathname !== '/') {
            window.location.href = '/'
          }
        }, 2000)
      } else {
        // Other errors
        toast.error(errorMessage || 'Something went wrong')
      }
    }
  }

  console.log({ errors })

  // Safety check: don't render if onClose is not provided
  if (!onClose) {
    return null
  }

  return (
    <>
      <div className="fixed inset-0 z-10 w-screen h-screen bg-black bg-opacity-30" onClick={onClose} />
    <div className="fixed scale-[.85] md:scale-75 2xl:scale-100 inset-0 flex items-center md:items-center justify-center w-screen h-screen z-[100]">
        <BackgroundGradient
          containerClassName={'relative z-20 '}
        className="z-20 p-7 md:p-9 overflow-hidden w-full md:min-w-[30rem] rounded-[22px] bg-gradient-to-br from-black via-black/90 to-black/70"
        onClick={(e) => e.stopPropagation()}
        >
          {onClose && (
            <X
              onClick={onClose}
              className="absolute w-6 h-6 p-1 text-white rounded-lg cursor-pointer top-4 right-4 hover:bg-white/20 z-30"
            />
          )}
          {/* <h1 className="mb-4 text-3xl font-bold text-center text-white">Welcome to Be-lla!</h1> */}
        <h1 className="mb-4 text-3xl font-bold text-center text-white">
            <span>Welcome to </span>
            <img src={BellaLogo} alt="BellaLogo" className="inline-block w-32 sm:w-36" />
          </h1>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
            <LabelInputContainer className="relative mb-4">
              <Label htmlFor="name" className="text-lg">
                What would you like to be called?
              </Label>
              <Input
                {...register('name')}
                id="name"
                className="h-12 text-lg bg-[#D9D9D9]"
                // placeholder="projectmayhem@fc.com"
                type="text"
                autoFocus
              />
              {errors?.name && <p className="absolute text-sm text-red-400 -bottom-5">{errors?.name?.message}</p>}
            </LabelInputContainer>
            <LabelInputContainer className="relative mb-4">
              <Label htmlFor="email">Email</Label>
              <Input
                {...register('email')}
                id="email"
                placeholder="Enter your email"
                type="text"
                className="h-12 text-lg bg-[#D9D9D9]"
              />
              {errors?.email && <p className="absolute text-sm text-red-400 -bottom-5 ">{errors?.email?.message}</p>}
            </LabelInputContainer>
            <div className="flex gap-2">
              <LabelInputContainer className="relative mb-4 max-sm:w-36">
                <Label htmlFor="birthdate">BirthDate</Label>
                {/* <Input
                  {...register('dob')}
                  id="email"
                  placeholder="Enter your Birthdate"
                  className="bg-[#D9D9D9]"
                  type="date"
                /> */}
                <Checkbox {...register('dob')} className='text-white' onChange={(e) => setValue('dob', e.target.checked ? "1980-01-01" : "")}>Are you 18+?</Checkbox>
                {errors?.dob && <p className="absolute text-sm text-red-400 -bottom-5 ">{errors?.dob?.message}</p>}
              </LabelInputContainer>

              <LabelInputContainer className="relative flex-1 mb-4">
                <Label htmlFor="gender">Gender</Label>
                <div className="flex items-center gap-2 mt-2">
                  <label className="flex items-center gap-2 mt-1">
                    <input 
                      type="radio" 
                      value="male" 
                      {...register('gender')} 
                      className="hidden" 
                      checked={selectedGender === 'male'}
                      onChange={() => {
                        setSelectedGender('male')
                        setValue('gender', 'male', { shouldValidate: true })
                        clearErrors('gender')
                      }}
                    />
                    <span
                      className={cn('flex items-center gap-2 cursor-pointer bg-[#D9D9D9] rounded-md p-1', {
                        '!outline-offset-2 !outline-[#D9D9D9] outline': selectedGender === 'male',
                      })}
                      onClick={() => {
                        setSelectedGender('male')
                        setValue('gender', 'male', { shouldValidate: true })
                        clearErrors('gender')
                      }}
                    >
                      <GenderMale size={30} className="text-[#00A2DD]" />
                    </span>
                  </label>
                  <label className="flex items-center gap-2 mt-1">
                    <input 
                      type="radio" 
                      value="female" 
                      {...register('gender')} 
                      className="hidden" 
                      checked={selectedGender === 'female'}
                      onChange={() => {
                        setSelectedGender('female')
                        setValue('gender', 'female', { shouldValidate: true })
                        clearErrors('gender')
                      }}
                    />
                    <span
                      className={cn('flex items-center gap-2 cursor-pointer bg-[#D9D9D9] rounded-md p-1', {
                        '!outline-offset-2 !outline-[#D9D9D9] outline': selectedGender === 'female',
                      })}
                      onClick={() => {
                        setSelectedGender('female')
                        setValue('gender', 'female', { shouldValidate: true })
                        clearErrors('gender')
                      }}
                    >
                      <GenderFemale size={30} className="text-[#DC02E0]" />
                    </span>
                  </label>
                  <label className="flex items-center gap-2 mt-1">
                    <input 
                      type="radio" 
                      value="other" 
                      {...register('gender')} 
                      className="hidden" 
                      checked={selectedGender === 'other'}
                      onChange={() => {
                        setSelectedGender('other')
                        setValue('gender', 'other', { shouldValidate: true })
                        clearErrors('gender')
                      }}
                    />
                    <span
                      className={cn(
                        'flex items-center gap-2 cursor-pointer text-lg bg-[#D9D9D9] rounded-md p-[0.3rem]',
                        {
                          '!outline-offset-2 !outline-[#D9D9D9] outline': selectedGender === 'other',
                        },
                      )}
                      onClick={() => {
                        setSelectedGender('other')
                        setValue('gender', 'other', { shouldValidate: true })
                        clearErrors('gender')
                      }}
                    >
                      Other
                    </span>
                  </label>
                  {errors.gender && (
                    <p className="absolute text-sm text-red-400 -bottom-5 text-nowrap">{errors.gender.message}</p>
                  )}
                </div>
              </LabelInputContainer>
            </div>
            {/* <div className="relative">
              <div id="recaptcha" className="mb-4 scale-95 md:scale-95 2xl:scale-100 "></div>
              {errors.recaptchaToken && (
                <p className="absolute bottom-0 text-sm text-red-400">{errors.recaptchaToken.message}</p>
              )}
            </div> */}
            <button
              className="relative flex items-center justify-center w-full h-10 gap-3  rounded-md shadow-sm bg-[#D9D9D9] !text-black font-medium group/btn "
              type="submit"
              disabled={isLoading}
            >
              {isLoading && <Spin />}
              Let&apos;s Go!
              {/* <BottomGradient /> */}
            </button>
          </form>

          <Divider
            style={{
              borderColor: '#fff',
              color: '#fff',
            }}
          ></Divider>
          <div className="flex justify-between">
            <Link to="/about-us" ref={aboutUsRef}>
              <Button
                // onClick={() => setIsPreferenceOpen(false)}
                borderRadius="1.75rem"
                className="p-0 font-sans text-[0.6rem] transition-all duration-300 ease-in-out md:text-base bg-primary hover:bg-primary-dark text-balance "
                containerClassName={'h-10 w-32 flex items-center justify-center md:w-48'}
              >
                <span className="text-text">A Note from our Heart</span>
              </Button>
            </Link>
            <Link to="/privacy-policy" ref={aboutUsRef}>
              <Button
                // onClick={() => setIsPreferenceOpen(false)}
                borderRadius="1.75rem"
                className=" p-0 font-sans text-[0.6rem] transition-all duration-300 ease-in-out md:text-base bg-primary hover:bg-primary-dark text-balance "
                containerClassName={'h-10 w-32 flex items-center justify-center md:w-48'}
              >
                <span className="text-text">Privacy Policy</span>
              </Button>
            </Link>
          </div>
          {/* <Link
          className="block mt-2 text-center text-white hover:underline"
          to="/login"
          onClick={() => setIsPremiumUser(true)}
        >
          Premium Login
        </Link> */}
        </BackgroundGradient>
      </div>
      </>
  )
}

export default RegisterUser

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 block w-full h-px transition duration-500 opacity-0 group-hover/btn:opacity-100 -bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
      <span className="absolute block w-1/2 h-px mx-auto transition duration-500 opacity-0 group-hover/btn:opacity-100 blur-sm -bottom-px inset-x-10 bg-gradient-to-r from-transparent bg-primary-500 to-transparent" />
    </>
  )
}
