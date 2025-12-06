import React, { useState } from 'react'
import { X } from '@phosphor-icons/react'
import { toast } from 'react-toastify'
import { BackgroundGradient } from '../../ui/backgrond-gradient'
import BellaLogo from '../../../assets/logo.png'
import useUpdateUserPreferance from '../../hooks/useUpdateUserPreferance'

const PledgeModal = ({ onClose }) => {
  const [selected, setSelected] = useState(null)
  const [customAmount, setCustomAmount] = useState('')
  const [error, setError] = useState('')
  const { mutateAsync: updateUserPreferance } = useUpdateUserPreferance()
  const [loading, setLoading] = useState(false)

  const options = [
    { id: 1, label: '$19.99: Support our mission', value: 20 },
    { id: 2, label: '$39.99: Help expand our reach', value: 40 },
    { id: 3, label: '$89.99: Contribute to development', value: 90 },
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
        onClose(true) // Redirect to home
        localStorage.setItem('pledge-modal-completev2', true)
      }, 2000)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-10 w-screen h-screen bg-black bg-opacity-30" />

      {/* <img src="https://trk.mrndigital.in/pixel?av=67ab10c03323c109245bf794"></img> */}
      <img src="https://spiffy.gotrackier.com/pixel?adid=67e64e444da2ca502a107d9e&goal_value=Session" ></img>

      <div className='fixed inset-0 max-sm:overflow-auto z-[101] max-sm:pb-10 max-sm:pt-20'>
        <div className="scale-[.85] md:scale-75 2xl:scale-100 inset-0 flex items-center md:items-center justify-center w-screen h-screen z-[100]">
          <BackgroundGradient
            containerClassName={'relative z-20 '}
            className="z-20 p-7 md:p-9 w-full md:min-w-[30rem] rounded-[22px] overflow-auto bg-gradient-to-br from-black via-black/90 to-black/70"
          >
            {/* <h1 className="mb-4 text-3xl font-bold text-center text-white">Welcome to Be-lla!</h1> */}
            <h1 className="mb-4 text-3xl font-bold text-center text-white">
              <span>Welcome to </span>
              <img src={BellaLogo} alt="BellaLogo" className="inline-block w-32 sm:w-36" />
            </h1>
            <X
              onClick={() => onClose()}
              className="absolute w-6 h-6 p-1 text-white rounded-lg cursor-pointer top-4 right-4 hover:bg-white/20"
            />

            <div className="mb-6">
              <h2 className="mb-4 text-2xl font-bold text-white">We're on a Mission to End Loneliness</h2>
              <p className="mb-4 text-gray-300">
                That's why we created Be-LLA – your AI friend who listens, supports, and gently guides you to reconnect
                with the world, step by step.
              </p>
              <p className="text-gray-300">
                While Be-LLA is still growing (and might have a few bumps along the way), your support can help her
                reach more people who need a friend like her.
              </p>
            </div>

            <div className="mb-6 space-y-4">
              {options.map((option) => (
                <label key={option.id} className="flex items-center space-x-3 text-white cursor-pointer">
                  <input
                    type="radio"
                    className="w-4 h-4 text-blue-500"
                    checked={selected === option.id}
                    onChange={() => setSelected(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}

              <div className="space-y-2">
                <label className="block text-white">Custom Amount:</label>
                <input
                  type="number"
                  className="w-full p-2 text-white bg-gray-800 border border-gray-600 rounded"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={handleAmountChange}
                  disabled={selected !== null}
                />
                {error && <p className="text-sm text-red-500">{error}</p>}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="mb-2 font-semibold text-white">Your Privacy, Our Promise</h3>
              <p className="text-gray-300">We respect your data and will never share it without your consent.</p>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                onClick={handleSubmit}
                className="p-3 mt-5 transition-all duration-150 delay-100 border rounded-md px-7 "
                disabled={loading}
                style={{
                  background: 'linear-gradient(90deg, #5BD7A9 0%, #65C7DD 27.5%, #86A7FA 70.5%, #CC84FF 100%)',
                }}
              >
                {loading ? 'Loading...' : 'Submit Pledge'}
              </button>
            </div>
          </BackgroundGradient>
        </div>
      </div>
    </>
  )
}

export default PledgeModal
