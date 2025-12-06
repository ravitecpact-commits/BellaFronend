import React, { useState, useRef } from 'react'
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'
const AUTH_CAROUSEL_DATA = [
  {
    title: 'Disclaimer',
    description: `
Our audience and services are directed to individuals 13 years and older. Our services are not intended for children under the age of 13. By signing up, you confirm that you are 13 years of age or older. If we discover that you are under 13 (or the applicable minimum age in your region, if greater), we will discontinue providing services to you and delete your account and data.

`,
extra: `Furthermore, we may limit the collection, use, and storage of information for users under 18. In some cases, certain features may not be available to individuals under 18 years of age.

By entering your age, you confirm that you are over 18 years old at the time of signup and comply with all local laws.`
  },
  {
    title: 'Privacy Policy',
    description: `Our audience and services are directed to individuals 13 years and older. Our services are not intended for children under the age of 13. By signing up, you confirm that you are 13 years of age or older. If we discover that you are under 13 (or the applicable minimum age in your region, if greater), we will discontinue providing services to you and delete your account and data.

`,extra:`Furthermore, we may limit the collection, use, and storage of information for users under 18. In some cases, certain features may not be available to individuals under 18 years of age.

 By entering your age, you confirm that you are over 18 years old at the time of signup and comply with all local laws.`
  }
]

const AuthCarousel = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const carouselRef = useRef(null)

  const handleReadMoreToggle = () => {
    setIsExpanded((prev) => !prev)
    setIsPaused((prev) => !prev)
    // Pause the carousel when expanding content
  }

  console.log({ carouselRef })

  return (
    <div className="fixed max-lg:hidden z-50 bottom-10 left-10 w-[43%]">
      <Carousel
        showArrows={true}
        showThumbs={false}
        infiniteLoop={true}
        autoPlay={!isPaused}
        interval={4000}
        ref={carouselRef}
      >
        {AUTH_CAROUSEL_DATA.map((content, index) => (
          <div className="mb-10 text-white" key={index}>
            <h1 className="my-1 text-3xl">{content.title}</h1>
            <p>
              {content.description}
              {!isExpanded && (
                <button className="inline text-blue-500 ms-2" onClick={handleReadMoreToggle}>
                  {isExpanded ? 'Read Less' : 'Read More'}
                </button>
              )}
            </p>
            <p className={`transition-all duration-300 ${isExpanded ? 'max-h-full' : 'max-h-20 overflow-hidden'}`}>
              {isExpanded
                ? content.extra
                : ''}
              {isExpanded && (
                <button className="inline text-blue-500 ms-2" onClick={handleReadMoreToggle}>
                  {isExpanded ? 'Read Less' : 'Read More'}
                </button>
              )}
            </p>
          </div>
        ))}
      </Carousel>
    </div>
  )
}

export default AuthCarousel
