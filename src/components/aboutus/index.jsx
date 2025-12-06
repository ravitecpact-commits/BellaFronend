// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import BellaLogo from '../../assets/logo.png'
import useUpdateUserPreferance from '../hooks/useUpdateUserPreferance'
import { toast } from 'react-toastify'
import { ArrowLeft } from '@phosphor-icons/react'

const AboutUs = () => {
  const [selected, setSelected] = useState(null)
  const [customAmount, setCustomAmount] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { mutateAsync: updateUserPreferance } = useUpdateUserPreferance()
  const navigate = useNavigate()

  const options = [
    { id: 1, label: '$19.99: Help us cover basic development costs', value: 20},
    { id: 2, label: '$39.99: Support our AI training and improvement', value: 40 },
    { id: 3, label: '$89.99: Contribute to our research and expansion', value: 90 },
  ]

  const handleAmountChange = (e) => {
    const value = e.target.value
    // Allow only integers and clear the error if valid
    if (/^\d*$/.test(value)) {
      setCustomAmount(value)
      setError('') // Clear error if input is valid
    } else {
      setError('Please enter a valid integer amount.')
    }
  }

  const handleSubmit = async () => {
    try {
      if (customAmount === '' && !selected) {
        setError('Please select or enter a valid pledge amount.')
        return
      }

      setLoading(true)

      const pledgeAmount = selected ? options.find((option) => option.id === selected).value : Number(customAmount)
      // Send pledgeAmount to API
      console.log('Sending pledge:', pledgeAmount)
      await updateUserPreferance({ pledge: pledgeAmount })
      toast.success('Thank you for your pledge!')
      setTimeout(() => {
        setLoading(false)
        navigate('/') // Redirect to home
      }, 2000)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className="flex flex-col items-center min-h-screen md:p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-black">

      {/*PIXEL*/}
      {/* <img src="https://trk.mrndigital.in/pixel?av=67ab10c03323c109245bf794"></img> */}
      <img src="https://spiffy.gotrackier.com/pixel?adid=67e64e444da2ca502a107d9e&goal_value=Session" ></img>
      

      
      <div className="max-w-4xl p-6 pt-0 bg-transparent rounded-lg shadow-lg">
        <div className="flex justify-end mt-2 ">
          <Link to={'/'} className="flex items-center gap-1 text-white group hover:underline -me-2">
            <ArrowLeft className="transition-all duration-200 group-hover:-translate-x-1 size-5 group-hover:scale-[1.15]" weight="bold" />
            Go back to your Be-lla
          </Link>
        </div>
        <div className="flex justify-center">
          <img src={BellaLogo} alt="BellaLogo" className="w-32" />
        </div>
        <h1 className="mb-4 text-2xl font-bold text-white">A Note from Our Hearts</h1>
        <p className="mb-4 text-gray-300">
          <span className="font-semibold">1.4 Billion People in the world</span> are facing loneliness -{' '}
          <span className="italic">WHO</span>
        </p>
        <p className="mb-4 text-gray-300">
          Welcome to our community, where we&apos;re dedicated to helping people combat loneliness and find connections. Our
          team has personally experienced the pain of feeling isolated, and we&apos;re passionate about creating a supportive
          companion that can make a real difference.
        </p>
        <h2 className="mb-4 text-xl font-bold text-white">Introducing Be-lla</h2>
        <p className="mb-4 text-gray-300">
          Your AI friend who&apos;s here to listen, support, and help you reconnect with the world at your own pace.
          What sets Be-lla apart is her unique approach: she&apos;s designed to encourage you to take small steps back
          into the world, with her by your side.
        </p>
        <h3 className="mb-2 text-lg font-bold text-white">Limited resources, limitless heart</h3>
        <p className="mb-4 text-gray-300">
          Be-lla is still in development due to our extremely limited resources, and you may encounter bugs or
          inconsistencies.
        </p>
        <p className="mb-4 text-gray-300">We respect your privacy and will not share your data without your consent.</p>
        <p className="mb-6 text-gray-300">
          We are really eager to listen, reach out to us at -
          <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">
            {' '}
            theteamofbella@gmail.com
          </a>
        </p>

        <h2 className="mb-4 text-xl font-bold text-white">Support Us</h2>
        <p className="mb-4 text-gray-300">
          If you find value in our mission, we invite you to support us with a pledge.
        </p>
        <ul className="mb-6 text-gray-300">
          {options.map((option) => (
            <label key={option.id} className="relative flex items-center mb-6 space-x-4 text-white cursor-pointer">
              <input
                type="radio"
                name="radio"
                className="hidden"
                checked={selected === option.id}
                onChange={() => setSelected(option.id)}
              />
              <div className="relative flex items-center justify-center">
                <span
                  className={`w-6 h-6 border-2 rounded-full ${
                    selected === option.id ? 'border-white bg-white scale-110' : 'border-white'
                  } transition-all duration-300`}
                >
                  {selected === option.id && <span className="w-3 h-3 rounded-full"></span>}
                </span>
                {selected === option.id &&
                  Array.from({ length: 8 }).map((_, index) => (
                    <span
                      key={index}
                      className="absolute w-2 h-2 bg-white rounded-full animate-crackerBurst"
                      style={{
                        transform: `rotate(${index * 45}deg) translate(0, -30px)`,
                        animationDelay: `${index * 0.05}s`,
                      }}
                    ></span>
                  ))}
              </div>
              <span>{option.label}</span>
            </label>
          ))}
          <li>Custom Amount: Enter any amount you&apos;d like to pledge</li>
          <input
            type="number"
            className="w-full p-3 mt-2 text-gray-300 bg-gray-800 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-blue-400"
            placeholder="Enter amount here"
            value={customAmount}
            onChange={handleAmountChange}
            disabled={selected !== null}
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
        </ul>
        <p className="mb-6 text-gray-300">
        Your pledge represents a commitment to support our mission. While the amount is not due right now, we may reach out soon with details on how to fulfill your contribution. Thank you for joining us in our effort to combat loneliness and foster meaningful connections for those who need them most.
        </p>
        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            className="px-6 py-2 mt-2 mb-4 font-semibold text-white transition-all duration-300 transform rounded-lg bg-gradient-to-r from-blue-500 to-green-500 hover:scale-105 hover:from-blue-400 hover:to-green-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Submit Pledge'}
          </button>
        </div>

        <p className="pt-4 text-sm text-center text-gray-500 border-t border-gray-700">
          By using our website and interacting with Be-lla, you acknowledge that you&apos;ve read and understood this
          message.
        </p>
      </div>
    </div>
  )
}

export default AboutUs
