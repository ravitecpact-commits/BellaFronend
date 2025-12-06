import React, { useEffect, useRef } from 'react'

const ThreeDotsLoader = () => {
  const ref = useRef();
  useEffect(() => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [ref]);
  return (
    <div className='w-12 h-6 mt-3 ms-10' ref={ref}>
      <div className="dot-falling text-text"></div>
    </div>
  )
}

export default ThreeDotsLoader
