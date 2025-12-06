import React, { useEffect, useRef, useState } from "react";
import { useMutation } from "react-query";
import { axiosInstance, setInstanceToken } from "../../lib/axios";
import SpeechToText from "./SpeechToText";
import { v4 as uuidv4 } from "uuid";
import { PaperPlaneRight } from "@phosphor-icons/react";
import SpeechToTextUpdated from "./SpeechToTextUpdated";
import { useTour } from "../tour/TourProvider";
import AzureSpeechToText from "./AzureSpeechToText";

const ChatInput = ({
  setAudioFile,
  setChats,
  isPlaying,
  setIsPlaying,
  mutateAsync,
  isLoading,
  selectedPersona,
}) => {
  const [prompt, setPrompt] = useState("");

  const {textAreaRef:textareaRef} = useTour();
  const [audioRef, setAudioRef] = useState(null);

  const session = localStorage.getItem("sessionid-bella");

  const handleInput = (e) => {
    const textarea = textareaRef.current;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 5 * 24)}px`;
    textarea?.scrollTo(0, textarea.scrollHeight);
  };

  const handleSendClick = async (_, transcript) => {
    if (!prompt && !transcript) return;
    try {
      setChats((prev) => [
        ...prev,
        { prompt: transcript || prompt, response: "", role: "user", audio: "" },
        {
          prompt: "",
          response: "",
          role: "assistant",
          isFetching: true,
          audio: "",
        },
      ]);
      setPrompt("");
      let sessionId = localStorage.getItem("sessionid-bella");
      localStorage.setItem("sessionid-bella", sessionId);
      const userMessage = transcript || prompt;
      const res = await mutateAsync({
        message: userMessage,
        sessionId,
        persona: selectedPersona?.id || 'all',
        personaPrompt: selectedPersona?.systemPrompt || '',
      });
      
      console.log('LLM Response received in ChatInput:', res);
      console.log('Response structure:', {
        'res': res,
        'res.data': res?.data,
        'res.data.data': res?.data?.data,
        'res.data.data.conversationalResponse': res?.data?.data?.conversationalResponse,
        'res.data.conversationalResponse': res?.data?.conversationalResponse,
        'res.conversationalResponse': res?.conversationalResponse,
        'Full res keys': res ? Object.keys(res) : 'res is null/undefined',
        'Full res.data keys': res?.data ? Object.keys(res.data) : 'res.data is null/undefined',
        'Full res.data.data keys': res?.data?.data ? Object.keys(res.data.data) : 'res.data.data is null/undefined',
      });
      
      setChats((prev) => {
        if (!Array.isArray(prev) || prev.length === 0) {
          console.warn('Chats array is empty, cannot update response. Prev:', prev);
          return prev;
        }
        
        const newChats = [...prev];
        // Safety check: ensure the last item exists before updating
        const lastIndex = newChats.length - 1;
        console.log('Updating chat at index:', lastIndex, 'Current chats:', newChats.length);
        console.log('Last chat item before update:', newChats[lastIndex]);
        
        if (lastIndex >= 0 && newChats[lastIndex]) {
          // Prioritize conversationalResponse from VITE_LLM_URL API
          // Response structure: { success: true, data: { conversationalResponse: "...", ... }, message: "...", ... }
          let responseText = '';
          
          // First priority: res.data.data.conversationalResponse (nested data structure)
          if (res?.data?.data?.conversationalResponse !== undefined && res?.data?.data?.conversationalResponse !== null) {
            responseText = res.data.data.conversationalResponse;
            console.log('✅ Found conversationalResponse in res.data.data.conversationalResponse');
          } 
          // Second priority: res.data.conversationalResponse (direct in data)
          else if (res?.data?.conversationalResponse !== undefined && res?.data?.conversationalResponse !== null) {
            responseText = res.data.conversationalResponse;
            console.log('✅ Found conversationalResponse in res.data.conversationalResponse');
          } 
          // Third priority: res.conversationalResponse (direct in response)
          else if (res?.conversationalResponse !== undefined && res?.conversationalResponse !== null) {
            responseText = res.conversationalResponse;
            console.log('✅ Found conversationalResponse in res.conversationalResponse');
          } 
          // Fallback to other response formats
          else if (res?.data?.data?.textResponse) {
            responseText = res.data.data.textResponse;
            console.log('⚠️ Using textResponse from res.data.data as fallback');
          } else if (res?.data?.textResponse) {
            responseText = res.data.textResponse;
            console.log('⚠️ Using textResponse from res.data as fallback');
          } else if (res?.data?.data?.response) {
            responseText = res.data.data.response;
            console.log('⚠️ Using response from res.data.data as fallback');
          } else if (res?.data?.response) {
            responseText = res.data.response;
            console.log('⚠️ Using response from res.data as fallback');
          } else if (res?.data?.data?.message) {
            responseText = res.data.data.message;
            console.log('⚠️ Using message from res.data.data as fallback');
          } else if (res?.data?.message) {
            responseText = res.data.message;
            console.log('⚠️ Using message from res.data as fallback');
          } else if (res?.textResponse) {
            responseText = res.textResponse;
            console.log('⚠️ Using textResponse (direct) as fallback');
          } else if (res?.response) {
            responseText = res.response;
            console.log('⚠️ Using response (direct) as fallback');
          } else if (typeof res?.data?.data === 'string') {
            responseText = res.data.data;
            console.log('⚠️ Using res.data.data (string) as fallback');
          } else if (typeof res?.data === 'string') {
            responseText = res.data;
            console.log('⚠️ Using res.data (string) as fallback');
          } else {
            // Last resort: show error message
            responseText = 'Unable to extract response from API. Please check console for details.';
            console.error('❌ Could not find conversationalResponse or any response field');
            console.error('Full response object:', res);
            console.error('Response structure:', {
              'res': res,
              'res.data': res?.data,
              'res.data.data': res?.data?.data,
              'res.data.data.conversationalResponse': res?.data?.data?.conversationalResponse,
            });
          }
          
          // Ensure responseText is a string
          if (typeof responseText !== 'string') {
            responseText = String(responseText);
          }
          
          // Clean up the response text
          // 1. Remove "Empathetic Response:" text (case-insensitive, with or without markdown, with or without colon)
          // Matches: "Empathetic Response:", "**Empathetic Response:**", "*Empathetic Response:*", "Empathetic Response", etc.
          responseText = responseText.replace(/\*\*?Empathetic\s+Response\*\*?:?\s*/gi, '');
          responseText = responseText.replace(/Empathetic\s+Response:?\s*/gi, '');
          
          // 2. Remove starting and ending double quotes
          responseText = responseText.trim();
          if (responseText.startsWith('"') && responseText.endsWith('"')) {
            responseText = responseText.slice(1, -1);
          }
          // Also handle escaped quotes
          if (responseText.startsWith('\\"') && responseText.endsWith('\\"')) {
            responseText = responseText.slice(2, -2);
          }
          
          // Trim again after removing quotes
          responseText = responseText.trim();
          
          console.log('✅ Extracted response text (before cleanup):', responseText);
          console.log('✅ Cleaned response text:', responseText);
          console.log('Response text length:', responseText?.length);
          
          // Update the chat with the response
          newChats[lastIndex] = {
            ...newChats[lastIndex],
            response: responseText,
            isFetching: false,
            audio: res?.data?.audioFile || res?.audioFile || '',
          };
          
          console.log('✅ Updated chat item with response:', {
            role: newChats[lastIndex].role,
            response: newChats[lastIndex].response,
            isFetching: newChats[lastIndex].isFetching,
          });
          console.log('Updated chats array length:', newChats.length);
        } else {
          console.warn('Last chat item does not exist at index:', lastIndex, 'Total chats:', newChats.length);
          console.warn('Chats array:', newChats);
        }
        return newChats;
      });
      if (res.data?.audioFile) {
        setAudioFile(res.data.audioFile);
      }
    } catch (error) {
      setChats((prev) => {
        const newChats = [...prev];
        // Safety check: ensure the last item exists before updating
        const lastIndex = newChats.length - 1;
        if (lastIndex >= 0 && newChats[lastIndex]) {
          newChats[lastIndex] = {
            ...newChats[lastIndex],
            response: error?.response?.data?.message || "Something went wrong. Please try again.",
            isFetching: false,
          };
        }
        return newChats;
      });
    } finally {
      // setPrompt("");
    }
  };

  const handleSpeechToText = ({ transcript, isListening }) => {
    setPrompt(transcript);
    console.log({ transcript, isListening });
    if (isListening) {
      return;
    } else {
      handleSendClick(null, transcript);
    }
  };

  useEffect(() => {
    handleInput();
  }, [prompt]);

  console.log({ prompt });

  return (
    <div className="sticky bottom-0 flex-shrink-0 w-full max-w-2xl">
      <div className="relative max-w-3xl" >
        {/* <audio ref={setAudioRef} src="/test-audio.mp3" /> */}
        <textarea
          ref={textareaRef}
          rows={1}
          id="chatInputMainwindow"
          disabled={isLoading}
          className="relative w-full p-3 border-2 outline-none resize-none ps-14 text-text bg-secondary pe-16 hide-scroll-bar border-slate-700 rounded-xl bg-opacity-70 focus:outline-primary"
          onInput={handleInput}
          onChange={(e) => setPrompt(e.target.value)}
          value={prompt}
          placeholder="Type something..."
          style={{
            lineHeight: "24px",
            caretColor: "var(--color-text)",
            border: "2px solid transparent",
            borderRadius: "1rem",
            // backgroundImage: 'linear-gradient(to right, var(--color-secondary), var(--color-secondary)), linear-gradient(to right, var(--color-primary-light), var(--color-primary-dark))',
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              isLoading ? null : handleSendClick();
            }
          }}
        />

        <span className="absolute left-3 top-[0.85rem] border-r border-primary ps-1 pe-3 z-50">
          {session ? (
            <AzureSpeechToText
              sendCommand={handleSpeechToText}
              setPrompt={setPrompt}
              isPlaying={isPlaying}
              setAudioFile={setAudioFile}
              setIsPlaying={setIsPlaying}
              isChatLoading={isLoading}
            />
          ) : null}
        </span>

        <div className="absolute flex items-center gap-1 -mt-1 -translate-y-1/2 top-1/2 right-1">
          <button
            className="flex items-center justify-center w-10 p-2 transition-all duration-300 rounded-full cursor-pointer size-10 hover:scale-110"
            onClick={handleSendClick} // Start listening when icon is clicked
            disabled={isLoading}
          >
            <PaperPlaneRight
              className="text-text"
              size={32}
              weight="duotone"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
