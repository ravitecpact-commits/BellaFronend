import { Microphone, MicrophoneSlash, StopCircle } from '@phosphor-icons/react'
import React, { useEffect, useRef, useState } from 'react'
import { useTour } from '../tour/TourProvider'
import { getTokenOrRefresh } from '../../lib/azureGetAuthToken'
import * as speechsdk from 'microsoft-cognitiveservices-speech-sdk'
import { ResultReason } from 'microsoft-cognitiveservices-speech-sdk'

let timer = null
let isVoiceMode = false

const AzureSpeechToText = ({ sendCommand, isPlaying, isChatLoading, setAudioFile, setIsPlaying }) => {
  const [isAwake, setIsAwake] = useState(false)
  const recognizerRef = useRef(null)
  const transcript = useRef('')
  const { micRef } = useTour()

  const stopAudioPlayback = () => {
    setIsPlaying(false)
    setAudioFile(null)
  }

  const stopRecognition = async (isTimeOut = false) => {
    if (transcript.current) {
      sendCommand({ transcript: transcript.current, isListening: false })
    }
    clearTimeout(timer)
    timer = null
    transcript.current = ''
    setIsAwake(false)
  }

  const handleMicClick = async () => {
    setIsAwake((prev) => {
      if (isChatLoading) return prev
      if (!prev) {
        stopAudioPlayback()
        startSpeechToText()
        isVoiceMode = true
      }
      if (prev) {
        stopRecognition()
        isVoiceMode = false
      }
      return !prev
    })
  }

  useEffect(() => {
    if (!isPlaying && isVoiceMode) {
      startSpeechToText()
      setIsAwake(true)
    }
  }, [isPlaying])

  useEffect(() => {
    return () => {
      if (recognizerRef.current) {
        recognizerRef.current.stopContinuousRecognitionAsync()
        recognizerRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    const handleWindowFocus = () => {
      if (isAwake, isVoiceMode, recognizerRef.current) {
        recognizerRef.current.startContinuousRecognitionAsync()
      }
    }
    const handleWindowBlur = () => {
      if (isAwake, isVoiceMode, recognizerRef.current) {
        recognizerRef.current.stopContinuousRecognitionAsync()
      }
    }

    window.addEventListener('focus', handleWindowFocus)

    window.addEventListener('blur', handleWindowBlur)

    return () => {
      window.removeEventListener('focus', handleWindowFocus)
      window.removeEventListener('blur', handleWindowBlur)
    }
  }, [isAwake, recognizerRef.current, isVoiceMode])

  async function startSpeechToText() {
    const tokenObj = await getTokenOrRefresh()
    const speechConfig = speechsdk.SpeechConfig.fromAuthorizationToken(tokenObj.authToken, tokenObj.region)
    speechConfig.speechRecognitionLanguage = 'en-IN'

    const audioConfig = speechsdk.AudioConfig.fromDefaultMicrophoneInput()
    const recognizer = new speechsdk.SpeechRecognizer(speechConfig, audioConfig)
    recognizerRef.current = recognizer

    // Handle recognition results
    recognizer.recognized = (s, e) => {
      if (e.result.reason === ResultReason.RecognizedSpeech && e.result.text) {
        if (timer) {
          clearTimeout(timer)
          timer = null
        }

        transcript.current += ' ' + e.result.text
        sendCommand({ transcript: transcript.current.trim(), isListening: true })

        if (transcript.current.trim()) {
          const timeoutId = setTimeout(() => {
            recognizerRef.current.stopContinuousRecognitionAsync(stopRecognition)
          }, 4000)
          timer = timeoutId
        }
      }
    }

    // Start continuous recognition
    recognizer.startContinuousRecognitionAsync()
  }

  console.log({ isAwake, transcript: transcript?.current, timerout: timer })

  return (
    <div className="relative flex items-center justify-center" ref={micRef}>
      {isPlaying ? (
        <StopCircle
          weight="fill"
          onClick={stopAudioPlayback}
          className="z-50 transition-all duration-300 cursor-pointer size-5 hover:scale-110 text-text"
        />
      ) : isAwake ? (
        <Microphone
          onClick={handleMicClick}
          weight="fill"
          className="z-50 transition-all duration-300 cursor-pointer size-5 hover:scale-110 text-text"
        />
      ) : (
        <MicrophoneSlash
          onClick={handleMicClick}
          weight="fill"
          className="z-50 transition-all duration-300 cursor-pointer size-5 hover:scale-110 text-text"
        />
      )}
      {isAwake && <div className="mic-shadow !-z-10"></div>}
    </div>
  )
}

export default AzureSpeechToText
