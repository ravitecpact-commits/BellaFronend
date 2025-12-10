import React, { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react'
import Background from './background'
import { themes, personas, categories } from '../../lib/constants'
import Header from '../header'
import { updateTailwindColors, getLocalStorage } from '../../lib/utils'
import { useMutation, useQuery, useQueryClient } from 'react-query'
import { axiosInstance, setInstanceToken } from '../../lib/axios'
import Chats from '../chats'
import ChatInput from '../chats/ChatInput'
import RegisterUser from './register-user'
import ChangeTheme from './change-theme'
import useVerifyUserQuery from '../hooks/useVerifyUserQuery'
import userGetSessionChats from '../hooks/userGetSessionChats'
import { Tour } from 'antd'
import { useTour } from '../tour/TourProvider'
import { useAuth } from '../../AuthContext'
import useCompleteTourMutation from '../hooks/useCompleteTourMutation'
import { useNavigate } from 'react-router-dom'
import usePledgeModal from './pledge-modal/use-pledge-modal'
import PledgeModal from './pledge-modal'
import PersonaChatWindow from './persona-chat-window'
import { 
  BookOpen, 
  Heart, 
  HeartStraight, 
  Briefcase, 
  ChartLineUp, 
  Coins, 
  Notebook,
  Heartbeat,
  Sparkle,
  Users,
  Star,
  ChatCircle
} from '@phosphor-icons/react'

const ChatPage = ({ isPremiumUser = false }) => {
  const themeName = localStorage.getItem('user-theme')
  const [theme, setTheme] = useState(
    themes.find((t) => t.name === themeName) || themes.find((t) => t.name === 'living-room'),
  )
  const [audioFile, setAudioFile] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const [isVerifiedUser, setIsVerifiedUser] = useState('false')
  const [token, setToken] = useState(null)
  // Initialize showRegisterPopup to false - only show when user clicks register button
  const [showRegisterPopup, setShowRegisterPopup] = useState(false)
  
  // Persona state
  const savedPersona = localStorage.getItem('selected-persona')
  const [selectedPersona, setSelectedPersona] = useState(
    personas.find((p) => p.id === savedPersona) || personas[0]
  )
  const [showPersonaSelector, setShowPersonaSelector] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [chatWindowOpen, setChatWindowOpen] = useState(false)
  const [chatWindowPersona, setChatWindowPersona] = useState(null)
  
  // Icon mapping
  const iconMap = {
    BookOpen,
    Heart,
    HeartStraight,
    Briefcase,
    ChartLineUp, // Used for Life Coach (TrendingUp alternative)
    Coins,
    Notebook,
    Heartbeat,
    Sparkle,
    Users,
  }
  
  // Filter personas by category
  const filteredPersonas = useMemo(() => {
    if (!personas || !Array.isArray(personas)) return []
    if (selectedCategory === 'all') return personas
    return personas.filter(p => p?.category === selectedCategory)
  }, [selectedCategory])

  const { data: chatHistory, isLoading: isChatHistoryLoading } = userGetSessionChats()
  const [chats, setChats] = useState([])
  const audioRef = useRef(null)

  const { data, isLoading } = useVerifyUserQuery(token, setIsVerifiedUser)
  const LLM_URL = import.meta.env.VITE_LLM_URL || 'http://localhost:8080/api/v1/emotion/analyze'
  
  console.log('LLM_URL:', LLM_URL)
  
  const { mutateAsync, isLoading: isChatLoading } = useMutation({
    mutationFn: async (payload) => {
      // Use VITE_LLM_URL for LLM requests (full URL)
      const { axios } = await import('../../lib/axios')
      console.log('Sending request to LLM:', LLM_URL, payload)
      const response = await axios.post(LLM_URL, {
        message: payload.message,
        sessionId: payload.sessionId,
        persona: payload.persona,
        personaPrompt: payload.personaPrompt,
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      console.log('LLM Response (full):', response)
      console.log('LLM Response.data:', response?.data)
      console.log('LLM Response.data.conversationalResponse:', response?.data?.conversationalResponse)
      
      // Return response in expected format - ensure conversationalResponse is accessible
      // axios.post returns { data: {...} }, so response.data contains the actual response
      const responseData = response.data || response;
      console.log('Main Chat - Returning response data:', responseData)
      console.log('Main Chat - conversationalResponse available:', responseData?.conversationalResponse !== undefined)
      return { data: responseData }
    },
  })

  const { steps, handleTourChange, settingsRef } = useTour()
  const { user, setUser } = useAuth()
  const { mutate: completeTour } = useCompleteTourMutation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { showPledgeModal, onPledgeModalClose } = usePledgeModal({ isUserLoggedIn: isVerifiedUser })

  useLayoutEffect(() => {
    const userdataString = localStorage.getItem('userdata')
    if (userdataString) {
      try {
        const userdata = JSON.parse(userdataString)
        const token = userdata?.token
        if (token) {
          setToken(token)
          setInstanceToken(token)
          setUser(userdata)
          setShowRegisterPopup(false) // Hide popup if user is verified
        } else {
          if (isPremiumUser) {
            navigate('/login')
            return
          }
          setIsVerifiedUser(false)
          // Don't show popup automatically on initial load
          setShowRegisterPopup(false)
        }
      } catch (error) {
        console.error('Error parsing userdata from localStorage:', error)
        // Clear invalid data
        localStorage.removeItem('userdata')
        if (isPremiumUser) {
          navigate('/login')
          return
        }
        setIsVerifiedUser(false)
        // Don't show popup automatically on initial load
        setShowRegisterPopup(false)
      }
    } else {
      if (isPremiumUser) {
        navigate('/login')
        return
      }
      setIsVerifiedUser(false)
      // Don't show popup automatically on initial load
      setShowRegisterPopup(false)
    }
    const theme = localStorage.getItem('user-theme')
    if (!theme) localStorage.setItem('user-theme', 'living-room')
  }, [])

  const handleOnRegister = () => {
    setIsVerifiedUser(true)
    setShowRegisterPopup(false)
    // Navigate to home page for registered users
    navigate('/')
    // setAudioFile("/bella/Welcome-audio.mp3");
  }

  useEffect(() => {
    updateTailwindColors(theme.colors)
  }, [theme])

  useEffect(() => {
    if (audioRef.current) {
      console.log(audioRef.current, { audioFile })
      // Add event listeners for play and ended
      const audio = audioRef.current

      const handlePlay = () => {
        setIsPlaying(true)
      }

      const handleEnded = () => {
        setIsPlaying(false)
      }

      audio.addEventListener('play', handlePlay)
      audio.addEventListener('ended', handleEnded)

      // Cleanup listeners
      return () => {
        audio.removeEventListener('play', handlePlay)
        audio.removeEventListener('ended', handleEnded)
      }
    }
  }, [audioRef])

  useEffect(() => {
    if (audioFile) {
      audioRef.current.play()
    } else {
      audioRef.current.pause()
    }
  }, [audioFile])

  useEffect(() => {
    if (theme) localStorage.setItem('user-theme', theme.name)
  }, [theme])

  useEffect(() => {
    if (selectedPersona) localStorage.setItem('selected-persona', selectedPersona.id)
  }, [selectedPersona])

  // Hide register popup when user becomes verified
  useEffect(() => {
    if (isVerifiedUser === true) {
      // User is verified, hide popup
      setShowRegisterPopup(false)
    }
    // Don't automatically show popup - only show when user clicks register button
  }, [isVerifiedUser])

  const handlePersonaSelect = (persona) => {
    setSelectedPersona(persona)
    setShowPersonaSelector(false)
  }

  const handleChatNow = (persona) => {
    // Check if user exists in localStorage (most reliable check)
    const userdataString = localStorage.getItem('userdata')
    
    // If userdata exists in localStorage, allow chat to open
    // This is the most reliable way to check since localStorage persists
    if (userdataString) {
      try {
        const userData = JSON.parse(userdataString)
        // If we can parse it and it's not empty, user is logged in
        if (userData && typeof userData === 'object') {
          console.log('User found in localStorage, opening chat window')
          setChatWindowPersona(persona)
          setChatWindowOpen(true)
          setSelectedPersona(persona)
          return
        }
      } catch (error) {
        console.error('Error parsing userdata:', error)
        // If parsing fails, clear invalid data
        localStorage.removeItem('userdata')
      }
    }
    
    // If user is not found, still open chat window (disable login redirection)
    // User can still use the chat, but may need to register/login for full functionality
    console.log('No valid user data found, but opening chat window anyway')
    console.log('Userdata string:', userdataString)
    console.log('Context user:', user)
    setChatWindowPersona(persona)
    setChatWindowOpen(true)
    setSelectedPersona(persona)
  }

  useEffect(() => {
    if (chatHistory && Array.isArray(chatHistory)) {
      setChats(chatHistory)
    } else {
      setChats([])
    }
  }, [chatHistory])

  useEffect(() => {
    return () => {
      queryClient.clear()
    }
  }, [])

  console.log({ isVerifiedUser, steps, user, isPremiumUser })

  const handleCompleteTour = (action) => {
    if (action === 'onFinish') settingsRef?.current?.click()
    setUser((prev) => ({ ...prev, user: { ...prev.user, tourguide: true } }))
    localStorage.setItem('userdata', JSON.stringify({ ...user, user: { ...user.user, tourguide: true } }))
    completeTour()
  }

  return (
    <div className="flex flex-col items-center h-[100dvh] pt-24">

      {/* Chat PIXEL */}
      {/* {isVerifiedUser === true && <img src="https://trk.mrndigital.in/pixel?av=67ab10c03323c109245bf794&goal_value=Chat"></img>} */}
      {isVerifiedUser === true && <img src="https://spiffy.gotrackier.com/pixel?adid=67e64e444da2ca502a107d9e"></img>}
      
      <audio ref={audioRef} src={audioFile} autoPlay />
      <Header 
        isPlaying={isPlaying} 
        isLoading={isChatLoading} 
        theme={theme} 
        setTheme={setTheme}
        onOpenRegister={() => setShowRegisterPopup(true)}
      />
      <Background theme={theme} gradient={theme.gradient} className={'fixed inset-0 w-screen h-[100dvh] -z-10'} />
      
      {/* Category Navigation Bar - HiAstro Style */}
      {categories && categories.length > 0 && (
        <div className="w-full max-w-6xl px-4 mb-4">
          <div className="flex items-center gap-3 p-2 overflow-x-auto bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 hide-scroll-bar shadow-lg">
            {categories.map((category) => {
              const IconComponent = iconMap[category?.icon]
              if (!category) return null
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 whitespace-nowrap min-w-[80px] ${
                    selectedCategory === category.id
                      ? 'bg-white/20 text-text scale-105'
                      : 'text-text/70 hover:bg-white/10 hover:scale-102'
                  }`}
                >
                  {IconComponent && <IconComponent size={24} weight={selectedCategory === category.id ? "fill" : "regular"} />}
                  <span className="text-xs font-medium">{category.name}</span>
                  {selectedCategory === category.id && (
                    <div className="w-full h-0.5 bg-orange-500 rounded-full mt-1" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Persona Cards - HiAstro Style */}
      {filteredPersonas && filteredPersonas.length > 0 && (
        <div className="w-full max-w-6xl px-4 mb-4 max-h-[60vh] overflow-y-auto hide-scroll-bar">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
            {filteredPersonas.map((persona) => {
              if (!persona || !persona.id) return null
              const isSelected = selectedPersona?.id === persona.id
              return (
              <div
                key={persona.id}
                onClick={() => handlePersonaSelect(persona)}
                className={`relative bg-white/10 backdrop-blur-md rounded-2xl border-2 transition-all duration-300 cursor-pointer overflow-hidden group ${
                  isSelected
                    ? 'border-orange-500 shadow-xl shadow-orange-500/20 scale-105'
                    : 'border-white/20 hover:border-white/40 hover:shadow-lg'
                }`}
              >
                {/* Profile Image Placeholder */}
                <div className="w-full h-48 bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center relative overflow-hidden">
                  {persona.image ? (
                    <img src={persona.image} alt={persona.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-white shadow-lg">
                      {persona.name.charAt(0)}
                    </div>
                  )}
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Star size={12} weight="fill" />
                      Active
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-text">{persona.name}</h3>
                    <div className="flex items-center gap-1 text-green-500">
                      <Star size={16} weight="fill" />
                      <span className="text-sm font-semibold">{persona.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-text/80 mb-3 line-clamp-2 min-h-[40px]">
                    {persona.previewText || persona.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text/60 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      {persona.languages.join(', ')}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleChatNow(persona)
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                        isSelected
                          ? 'bg-orange-500 text-white hover:bg-orange-600'
                          : 'bg-white/20 text-text hover:bg-white/30'
                      }`}
                    >
                      <ChatCircle size={16} weight="fill" />
                      Chat Now
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
          </div>
        </div>
      )}
      
      {/* <ChangeTheme theme={theme} setTheme={setTheme} /> */}
      {/* Main Chat Interface - Hidden by default, only PersonaChatWindow shows when Chat Now is clicked */}
      {showPledgeModal && isVerifiedUser && <PledgeModal onClose={onPledgeModalClose} />}
      {isVerifiedUser && (
        <Tour
          steps={steps}
          open={!user?.user?.tourguide}
          onChange={handleTourChange}
          onFinish={() => handleCompleteTour('onFinish')}
          onClose={handleCompleteTour}
        />
      )}
      {!isPremiumUser && showRegisterPopup && !isLoading && isVerifiedUser !== true && (
        <RegisterUser 
          onRegister={handleOnRegister} 
          onClose={() => setShowRegisterPopup(false)}
        />
      )}

      {/* Persona Chat Window - Bottom Right Corner */}
      <PersonaChatWindow
        persona={chatWindowPersona}
        isOpen={chatWindowOpen}
        onClose={() => setChatWindowOpen(false)}
        onMinimize={(minimized) => {}}
      />
    </div>
  )
}

export default ChatPage
