/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useCallback, useState } from "react";
import { Microphone, StopCircle } from "@phosphor-icons/react";
import _regeneratorRuntime from "regenerator-runtime";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

let timeout;
const SILENCE_INTERVAL = 3_200; // wait in seconds of silence before closing.
const WAKE_WORD = [
  "hello bella",
  "hey bella",
  "okay bella",
  "hey bela",
  "hello bela",
  "ok bella",
  "okay bela",
  "hey bala",
  "hello bala",
  "ok bala",
]; // the trigger word to start listening to commands

const STOP_WORDS = [
  'stop',
  'top',
  'cop',
  'op',
]

export default function SpeechToText({
  sendCommand,
  tts,
  isPlaying,
  setAudioFile,
  setIsPlaying,
  isChatLoading,
}) {
  const [isVoiceChat, setIsVoiceChat] = useState(false);
  const [isAwake, setIsAwake] = useState();
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
    browserSupportsContinuousListening,
    isMicrophoneAvailable,
  } = useSpeechRecognition({
    clearTranscriptOnListen: true,
  });

  // const { volume, frequency } = useAudioAnalyser()
  // const { isPlaying } = useAudioContext()

  console.log({ transcript, listening, isPlaying, isAwake, isChatLoading });

  function startSTTSession(from) {
    if (!isMicrophoneAvailable) {
      alert(
        "Bella does not have access to microphone. Please enable it for this site to use this feature."
      );
      return;
    }

    if (from === "button") setIsAwake((prev) => !prev);

    resetTranscript();
    SpeechRecognition.startListening({
      continuous: browserSupportsContinuousListening || true, // Always continuous listening
      language: window?.navigator?.language ?? "en-IN",
    });
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  function endTTSSession() {
    // SpeechRecognition.stopListening()
    if (transcript.length > 0 && isAwake) {
      sendCommand({ transcript, isListening: false });
    }
    resetTranscript();
    clearTimeout(timeout);
    // startSTTSession()
    // setIsAwake(true) // Reset wake status
  }

  const handleKeyPress = useCallback(
    (event) => {
      if (event.ctrlKey && event.keyCode === 77) {
        // Ctrl+M to toggle
        if (listening) {
          endTTSSession();
        } else {
          startSTTSession();
        }
      }
    },
    [listening, endTTSSession, startSTTSession]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);

  useEffect(() => {
    if (transcript?.length > 0 && listening) {
      const normalizedTranscript = transcript.toLowerCase().trim();

      const wakeWordDetected = WAKE_WORD.some((word) =>
        normalizedTranscript.includes(word)
      );

      if (STOP_WORDS.some((word) => normalizedTranscript.includes(word)) && !isChatLoading && isPlaying) {
        setIsAwake(true);
        setAudioFile(null);
        setIsPlaying(false);
        resetTranscript();
      }

      if (!isAwake && wakeWordDetected) {
        // Wake word detected, now it's "awake" and listening for commands
        setIsVoiceChat(true);
        setIsAwake(true);
        resetTranscript();
      } else if (isAwake) {
        // After the wake word is detected, process the remaining transcript
        console.log("Command:", transcript);
        sendCommand({ transcript, isListening: true });
        clearTimeout(timeout);

        timeout = setTimeout(() => {
          endTTSSession(); // End the session if silence is detected
        }, SILENCE_INTERVAL);
      }
    }
  }, [transcript, listening, isAwake]);

  useEffect(() => {
    startSTTSession(); // Start the STT session on component mount
  }, []);

  useEffect(() => {
    const handleWindowBlur = () => {
      // setIsFocused(false)
      if (listening) {
        SpeechRecognition.stopListening();
      }
    };

    const handleWindowFocus = () => {
      // setIsFocused(true)
      if (!listening) {
        startSTTSession();
      }
    };

    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);

    return () => {
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, [listening]);

  // useEffect(() => {
  //   if (isPlaying) {
  //     endTTSSession()
  //   } else {
  //     startSTTSession()
  //   }
  // }, [isPlaying])

  useEffect(() => {
    if (isPlaying) {
      setIsAwake(false);
      // if (listening) {
      //   SpeechRecognition.stopListening(); // Stop listening when isPlaying is true
      // }
    } else {
      resetTranscript();
      if (!listening) {
        startSTTSession(); // Resume listening when isPlaying is false
      }
      if (!isAwake && isAwake !== undefined && isVoiceChat) {
        setIsAwake(true);
      }
    }
  }, [isPlaying, listening, isVoiceChat]);

  useEffect(() => {
    if (isChatLoading && isVoiceChat) {
      console.log(transcript, "transcsdfadfsdafd")
      setIsAwake((p) => !p);
    }
  }, [isChatLoading, isVoiceChat]);

  if (!browserSupportsSpeechRecognition) return null;

  return (
    <div
      id="text-size-btn"
      data-tooltip-id="tooltip-text-size-btn"
      data-tooltip-content={tts?.speaking ? "Stop" : "Speak your prompt"}
      aria-label="Speak your prompt"
      className={`relative flex justify-center items-center opacity-60 hover:opacity-100 cursor-pointer ${
        listening ? "!opacity-100" : ""
      }`}
    >
      {/* {!isPlaying && !listening ? (
        <StopCircle
          className={`w-7 h-7 hover:scale-105 text-black z-50`}
          weight="fill"
          onClick={() => tts?.endSpeechUtterance()}
        />
      ) : ( */}
      <div className="flex items-center justify-center">
        {/* {isPlaying ? (
          <StopCircle
            className={`w-7 h-7 hover:scale-105 text-black z-50`}
            weight="fill"
            onClick={() => setAudioFile(null)}
          />
        ) : ( */}
        <Microphone
          weight="fill"
          className={`size-5 hover:scale-110 transition-all duration-300 z-50 text-primary`}
          onClick={() => {
            setIsPlaying(false);
            startSTTSession("button");
            if(isAwake) setIsVoiceChat(false)
          }}
        />
        {/* )} */}
        {listening && isAwake && <div className="mic-shadow"></div>}
      </div>
      {/* )} */}
    </div>
  );
}
