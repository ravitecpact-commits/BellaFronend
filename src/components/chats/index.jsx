import React, { useEffect, useRef } from "react";
import Chat from "./Chat";

const Chats = ({ chats, setAudioFile, isPlaying }) => {
  const ref = useRef();
  
  // Ensure chats is always an array
  const chatsArray = Array.isArray(chats) ? chats : [];
  
  useEffect(() => {
    if (ref.current && chatsArray.length > 0) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [chatsArray]);
  
  console.log({chats, chatsArray})
  
  return (
    <div className="flex-1 flex-grow w-full max-w-2xl px-2 mt-1 b g-transparent max-md:mx-2">
      <div className="flex flex-col gap-3">
        {chatsArray.map((chat, index) => {
          // Filter out invalid chat objects
          if (!chat || typeof chat !== 'object') {
            return null;
          }
          return (
            <Chat isPlaying={isPlaying} key={index} chat={chat} setAudioFile={setAudioFile} />
          );
        })}
        <div ref={ref} className="h-3" />
      </div>
    </div>
  );
};

export default Chats;
