/* eslint-disable react/no-unknown-property */
/* eslint-disable no-prototype-builtins */
/* eslint-disable no-dupe-keys */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { axiosInstance } from '../../lib/axios'
import ToggleButton from '../ui/toggle-button'
import useGetUserPreference from '../hooks/useGetUserPreference'
import { cn, hex2RGB } from '../../lib/utils'
import useUpdateUserPreferance from '../hooks/useUpdateUserPreferance'
import ThemeModal from '../chat-page/change-theme/ThemeModal'
import { useTour } from '../tour/TourProvider'
import { useAuth } from '../../AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { Divider } from 'antd'
import { toast } from 'react-toastify'

const Preferences = ({ onClose, isPlaying, isLoading, theme, setTheme }) => {
  const [isSuccessAnimtion, setIsSuccessAnimtion] = useState(false)
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false)
  const { voiceRef, changeThemeRef } = useTour()
  // const [formData, setFormData] = useState({
  //   gender: null,
  //   icognitoMode: false,
  // });

  const { data: preference } = useGetUserPreference()
  const { mutateAsync: updateUserPreferance } = useUpdateUserPreferance()

  const { isPremiumUser, setIsPremiumUser } = useAuth()
  // const navigate = useNavigate()

  // useEffect(() => {
  //   if (preference?.data?.preferences) {
  //     setFormData({
  //       gender: preference?.data?.preferences?.gender,
  //       icognitoMode: preference?.data?.preferences?.icognitoMode,
  //     });
  //   }
  // }, [preference]);

  // console.log({formData, preference})

  // useEffect(() => {
  //   if(formData.gender || formData.icognitoMode){
  //     updateUserPreferance({systemSetting:formData})
  //   }
  // }, [formData])

  const handleLogout = () => {
    localStorage.removeItem('userdata')
    localStorage.removeItem('sessionid-bella')
    window.location.reload()
    window.location.reload()
    // navigate("/login");
  }

  const handleDataUpdate = async (key, value) => {
    const payload = { ...preference?.data?.preferences, [key]: value }
    delete payload.id
    delete payload.userId
    await updateUserPreferance({ [key]: value })
      // .then(() => key === 'wantPremium' && toast.success('Thank you for subscribing!'))
      .finally(() => {
        if (key === 'wantPremium') {
          setIsSuccessAnimtion(true)
          setTimeout(() => {
            setIsSuccessAnimtion(false)
          }, 1500)
        }
      })
  }

  const preferenceData = preference?.data?.data?.preference || {}
  console.log({ preferenceData })

  return (
    <>
      <div className="fixed top-0 left-0 z-20 w-screen h-screen bg-transparent" onClick={onClose}></div>
      <div
        className={cn(
          'absolute right-0 z-30 w-64 px-4 space-y-1 py-3 rounded-lg top-16 bg-secondary border border-primary',
          {
            'touch-none cursor-not-allowed': isLoading || isPlaying,
          },
        )}
      >
        <div className="flex items-center gap-3" ref={voiceRef}>
          <label className="text-text">Voice:</label>
          <span
            className={cn(
              'hover:bg-primary-light text-sm hover:bg-opacity-60 p-1 rounded-lg scale-105 transition-all duration-150 text-text cursor-pointer',
              {
                'bg-primary': preferenceData?.voice === 'male',
                'touch-none cursor-not-allowed pointer-events-none': isLoading || isPlaying,
              },
            )}
            onClick={() => handleDataUpdate('voice', 'male')}
          >
            Male
          </span>
          <span>/</span>
          <span
            className={cn(
              'hover:bg-primary-light text-sm hover:bg-opacity-60 p-1 rounded-lg scale-105 transition-all duration-150 text-text cursor-pointer',
              {
                'bg-primary': preferenceData?.voice === 'female',
                'touch-none cursor-not-allowed pointer-events-none': isLoading || isPlaying,
              },
            )}
            onClick={() => handleDataUpdate('voice', 'female')}
          >
            Female
          </span>
        </div>
        <Divider />
        <div>
          <div
            className="flex-1 p-1 text-center transition-all duration-150 cursor-pointer hover:bg-primary-light bg-opacity-10 hover:rounded-lg text-text underline-offset-1 "
            onClick={() => setIsThemeModalOpen(true)}
            ref={changeThemeRef}
            // style={{background: `rgba(${hex2RGB(theme.colors.primary.light)}, 0.2)`}}
          >
            Change Theme
          </div>
        </div>
        <Divider />

        {/* {!isPremiumUser && (
          <div>
            <div
              className="flex-1 p-1 text-center transition-all duration-150 cursor-pointer hover:bg-primary-light hover:bg-opacity-10 hover:rounded-lg text-text underline-offset-1 "
              onClick={() => {
                navigate('/signup')
                setIsPremiumUser(true)
              }}
              ref={changeThemeRef}
            >
              Create a Premium Account
            </div>
          </div>
        )} */}

        {/* <Divider /> */}

        <Link to="/privacy-policy">
          <div
            className="flex-1 p-1 text-center transition-all duration-150 cursor-pointer hover:bg-primary-light bg-opacity-10 hover:rounded-lg text-text underline-offset-1 "
            ref={changeThemeRef}
            // style={{background: `rgba(${hex2RGB(theme.colors.primary.light)}, 0.2)`}}
          >
            Privacy Policy
          </div>
        </Link>
        <Divider />

        <div className="flex items-center gap-3">
          <div
            className="flex-1 p-1 text-center transition-all duration-150 cursor-pointer hover:bg-primary-light hover:bg-opacity-10 hover:rounded-lg text-text underline-offset-1 "
            onClick={handleLogout}
          >
            {isPremiumUser ? 'Logout' : 'Sign out'}
          </div>

          {/* <label className="text-text">Incognito Mode: </label>
          <ToggleButton
            isChecked={preferenceData?.icognitoMode}
            onChage={(e) => handleDataUpdate("icognitoMode", e.target.checked)}
            disabled={isLoading || isPlaying}
          /> */}
        </div>

        {preferenceData.hasOwnProperty('wantPremium') &&
          !isPremiumUser &&
          !isSuccessAnimtion &&
          !preferenceData?.wantPremium && (
            <>
              <Divider className="mb-2 " />
              <div className="flex items-center justify-center h-full p-4 transition-all duration-150 cursor-pointer hover:bg-primary-light hover:bg-opacity-10 hover:rounded-lg text-text underline-offset-1 text-wrap">
                <div className="text-center">
                  <h3 className="mb-2 font-semibold">Premium Features Coming Soon!</h3>
                  {/* <p className="mb-4 text-sm text-gray-500">
        Unlock exclusive features by creating a premium account.
      </p> */}
                  <button
                    className="px-4 py-2 transition-all duration-150 rounded-lg shadow-md text-text bg-primary hover:bg-primary-dark"
                    // onClick={() => {
                    //   navigate('/signup')
                    //   setIsPremiumUser(true)
                    // }}
                    onClick={() => handleDataUpdate('wantPremium', true)}
                    ref={changeThemeRef}
                  >
                    Be the First to Know
                  </button>
                </div>
              </div>
            </>
          )}
        {isSuccessAnimtion && (
          <div class="success-animation">
            <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
              <path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
        )}
      </div>
      {isThemeModalOpen && (
        <ThemeModal
          open={isThemeModalOpen}
          onClose={() => setIsThemeModalOpen(false)}
          setTheme={setTheme}
          theme={theme}
        />
      )}
    </>
  )
}

export default Preferences
