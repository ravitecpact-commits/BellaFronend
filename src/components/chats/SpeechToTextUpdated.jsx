import { Microphone, MicrophoneSlash, StopCircle } from '@phosphor-icons/react'
import React, { useEffect, useRef, useState } from 'react'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import { useTour } from '../tour/TourProvider'

// let timeout
const SILENCE_INTERVAL = 5000
const WAKE_WORD = [
  'hello bella',
  'hey bella',
  'okay bella',
  'hey bela',
  'hello bela',
  'ok bella',
  'okay bela',
  'hey bala',
  'hello bala',
  'ok bala',
  'bela',
  'bella',
  'hello below',
  'hey below',
  'ok below',
  'helo below',
  'helo brother',
  'hello brother',
  'hello be',
  'hey be',
  'ok be',
  'helo be',
  'hello',
  'helo'
]

const STOP_WORDS = ['stop', 'top', 'cop', 'op', 'stock', 'speaking', 'peeking', 'speak']
// let isVoiceMode = false

const SpeechToTextUpdated = ({ sendCommand, isPlaying, isChatLoading, setAudioFile, setIsPlaying }) => {
  const [isAwake, setIsAwake] = useState() // 'undefined'(to track initial state), 'true', 'false'
  const timeout = useRef(null);
  const isVoiceMode = useRef(false);
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
    browserSupportsContinuousListening,
    isMicrophoneAvailable,
  } = useSpeechRecognition({
    clearTranscriptOnListen: true,
  })

  const { micRef } = useTour()

  function startTTSessionOnLoad(from) {
    if (browserSupportsSpeechRecognition && !isMicrophoneAvailable) {
      alert('Bella does not have access to microphone. Please enable it for this site to use this feature.')
      return
    }

    resetTranscript()
    SpeechRecognition.startListening({
      continuous: browserSupportsContinuousListening || true, // Always continuous listening
      language: window?.navigator?.language ?? 'en-IN',
    })
  }

  function sendToApi(transcript) {
    sendCommand({ transcript, isListening: false })
    resetTranscript()
    clearTimeout(timeout.current)

    //stop the player
    stopAudioPlayback()
  }

  const handleTranscript = () => {
    if (!listening || isChatLoading) return

    const isWakeWordDetected = WAKE_WORD.some((word) => transcript.toLowerCase().includes(word))
    const isStopWordDetected = STOP_WORDS.some((word) => transcript.toLowerCase().includes(word))

    if (isPlaying && isStopWordDetected) {
      stopAudioPlayback()
      resetTranscript()
      return //return when stopped
    }

    //reset the transcript from the player if stop words are not detected
    // slight bug is that it will stop when the textResonse has the stop words in it
    if (isPlaying && !isStopWordDetected) resetTranscript()

    if (isPlaying) return //return if playback is ongoing

    if (isWakeWordDetected && !isAwake) {
      setIsAwake(true)
      stopAudioPlayback()
      resetTranscript()
      isVoiceMode.current = true
      return
    }

    if (!isAwake || transcript.trim() === '') return

    sendCommand({ transcript, isListening: true })
    clearTimeout(timeout.current)

    const timeoutId = setTimeout(() => {
      sendToApi(transcript)
    }, SILENCE_INTERVAL)
    timeout.current = timeoutId

    return timeoutId
  }

  useEffect(() => {
    const timeoutId = handleTranscript()
  }, [transcript])

  //handle the wake when chat is loading or audio is playing
  useEffect(() => {
    if (isChatLoading) {
      //set undefined(initial state) when the chat starts loading to track it in the last else condition to differentiate which action set the set
      setIsAwake()
    } else if (isPlaying) {
      //set false
      setIsAwake(false)
    } else if (isAwake === false && isVoiceMode.current) {
      //check if isawake has been triggered or not and if voice mode is active then only make it awake again
      setIsAwake(true)
    }
  }, [isChatLoading, isPlaying])

  // start the transcript listening
  useEffect(() => {
    startTTSessionOnLoad()

    window.addEventListener('blur', SpeechRecognition.stopListening)
    window.addEventListener('focus', startTTSessionOnLoad)

    return () => {
      window.removeEventListener('blur', SpeechRecognition.stopListening)
      window.removeEventListener('focus', startTTSessionOnLoad)
      SpeechRecognition.stopListening()
    }
  }, [])

  //reset the transcipts when chat loading is doen or when the audio playing is done
  useEffect(() => {
    if (!isChatLoading || !isPlaying) {
      resetTranscript()
    }
  }, [isChatLoading, isPlaying])

  console.log('updatedTTS', {listening, isVoiceMode: isVoiceMode.current, isAwake, transcript, isPlaying, isChatLoading  })

  const stopAudioPlayback = () => {
    setIsPlaying(false)
    setAudioFile(null)
  }

  const handleMicClick = () =>
    setIsAwake((prev) => {
      if (isChatLoading) return prev //return if button is clicked while chatloading
      if (!prev) {
        stopAudioPlayback()
        resetTranscript()
      } //stop any existing audio playback
      if (prev) {
        isVoiceMode.current = false //reset voice mode
        // return undefined; //reset to initial state
      }
      return !prev
    })

  if (!browserSupportsSpeechRecognition) return null;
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

export default SpeechToTextUpdated
