import React, { useState, useRef, useEffect } from 'react'
import { X, Minus } from '@phosphor-icons/react'
import Chats from '../../chats'
import ChatInput from '../../chats/ChatInput'
import { useMutation } from 'react-query'
import { axios } from '../../../lib/axios'
import userGetSessionChats from '../../hooks/userGetSessionChats'

const PersonaChatWindow = ({ persona, isOpen, onClose, onMinimize }) => {
  const [chats, setChats] = useState([])
  const [isMinimized, setIsMinimized] = useState(false)
  const [audioFile, setAudioFile] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const chatWindowRef = useRef(null)

  const { data: chatHistory } = userGetSessionChats()
  const LLM_URL = import.meta.env.VITE_LLM_URL || 'http://localhost:8080/api/v1/emotion/analyze'
  
  const { mutateAsync, isLoading: isChatLoading } = useMutation({
    mutationFn: async (payload) => {
      // Use VITE_LLM_URL for LLM requests (full URL)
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
      console.log('Persona Chat Window LLM Response (full):', response)
      console.log('Persona Chat Window LLM Response.data:', response?.data)
      console.log('Persona Chat Window LLM Response.data.conversationalResponse:', response?.data?.conversationalResponse)
      
      // Return response in expected format - ensure conversationalResponse is accessible
      const responseData = response.data || response;
      console.log('Persona Chat Window - Returning response data:', responseData)
      return { data: responseData }
    },
  })

  // Clear chats immediately when persona changes
  useEffect(() => {
    if (persona?.id) {
      // Clear chats when a different persona is selected
      setChats([])
    }
  }, [persona?.id])

  // Load chat history only when there are no chats and no persona is selected
  // This prevents loading history when switching personas
  useEffect(() => {
    if (!persona?.id && chatHistory && Array.isArray(chatHistory) && chats.length === 0) {
      setChats(chatHistory)
    }
  }, [chatHistory, persona?.id])

  const handleMinimize = () => {
    setIsMinimized(!isMinimized)
    if (onMinimize) onMinimize(!isMinimized)
  }

  if (!isOpen || !persona) return null

  return (
    <div
      ref={chatWindowRef}
      className={`fixed bottom-4 right-4 z-50 flex flex-col bg-white/10 backdrop-blur-md rounded-2xl border-2 border-white/20 shadow-2xl transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`}
      style={{
        maxWidth: 'calc(100vw - 2rem)',
        maxHeight: 'calc(100vh - 2rem)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/20 bg-white/5 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: persona?.color || '#6366f1' }}
          />
          <div>
            <h3 className="font-semibold text-text">{persona?.name || 'Bella'}</h3>
            <p className="text-xs text-text/60">{persona?.specialty || 'General'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleMinimize}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors text-text"
            title={isMinimized ? 'Expand' : 'Minimize'}
          >
            <Minus size={18} weight="bold" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-red-500/20 transition-colors text-text"
            title="Close"
          >
            <X size={18} weight="bold" />
          </button>
        </div>
      </div>

      {/* Chat Content */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 hide-scroll-bar">
            <Chats
              chats={chats}
              setAudioFile={setAudioFile}
              isPlaying={isPlaying}
            />
          </div>
          <div className="border-t border-white/20 p-4 bg-white/5 rounded-b-2xl">
            <ChatInput
              setChats={setChats}
              setAudioFile={setAudioFile}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              mutateAsync={mutateAsync}
              isLoading={isChatLoading}
              selectedPersona={persona}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default PersonaChatWindow

