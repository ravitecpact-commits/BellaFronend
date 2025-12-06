import React from 'react'
import { cn, renderMarkdown } from '../../lib/utils'
import { TextGenerateEffect } from '../ui/text-generate-effect'
import { SpeakerHigh } from '@phosphor-icons/react'
import ThreeDotsLoader from '../ui/three-dots-loader'
import createDOMPurify from "dompurify";

const DOMPurify = createDOMPurify(window);

const Chat = ({ chat, setAudioFile, isPlaying }) => {
  // Safety check: ensure chat exists and has required properties
  if (!chat || typeof chat !== 'object') {
    return null;
  }
  
  const { prompt = '', response = '', role = 'assistant', isFetching = false, audio = '' } = chat;
  
  // Debug logging
  if (role === 'assistant' && !isFetching) {
    console.log('Chat component - Assistant message:', { response, prompt, role, isFetching });
  }
  
  return (
    <div
      className={cn('w-full flex relative', {
        'justify-end': role === 'user',
      })}
    >
      <div
        className={cn(
          'text-white border-gradient group p-1 max-sm:p-2 px-2 rounded-2xl font-mono max-w-[70%]',
          {
            'rounded-br-none bg-primary max-md:me-1': role === 'user',
            'rounded-bl-none bg-secondary bg-opacity-70 max-sm:ms-1': role === 'assistant',
          },
        )}
      >
        {isFetching ? (
          <ThreeDotsLoader />
        ) : (
          // <TextGenerateEffect
          //   words={role === 'user' ? prompt : role === 'assistant' ? response : ''}
          //   animated={role === 'assistant' && isPlaying ? true : false}
          // />
          <div className='p-1 overflow-auto font-sans text-base font-light leading-snug tracking-wide text-text'>
            {role === 'user' ? (
              <div dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(renderMarkdown(prompt || '')),
              }} />
            ) : (
              <>
                {response ? (
                  <div dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(renderMarkdown(String(response))),
                  }} />
                ) : (
                  <span className="text-text/50 italic">Waiting for response...</span>
                )}
              </>
            )}
          </div>
        )}
        {/* <ChatUtils role={role} audio={audio} setAudioFile={setAudioFile} /> */}
      </div>
    </div>
  )
}

export default Chat

const ChatUtils = ({ role, audio, setAudioFile }) => {
  return (
    audio && (
      <span
        className={`absolute hidden bg-slate-500 p-1 rounded-lg -bottom-5 ${
          role === 'assistant' ? 'left-0 group-hover:block ' : 'hidden'
        }`}
      >
        <SpeakerHigh size={16} className="p-1 rounded-md cursor-pointer hover:bg-slate-600 size-5" onClick={() => setAudioFile(audio)} />
      </span>
    )
  )
}
