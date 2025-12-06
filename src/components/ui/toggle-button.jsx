import React, { useState } from 'react'

const ToggleButton = ({isChecked, onChage, disabled}) => {

  return (
    <>
      <label className='flex items-center cursor-pointer select-none'>
        <div className='relative'>
          <input
            type='checkbox'
            checked={isChecked}
            onChange={onChage}
            className='sr-only'
            disabled={disabled}
          />
          <div
            className={`box block h-5 w-8 rounded-full ${
              isChecked ? 'bg-primary' : 'bg-text'
            }`}
          ></div>
          <div
            className={`absolute left-1 top-1 flex size-3 items-center justify-center rounded-full bg-secondary transition ${
              isChecked ? 'translate-x-full' : ''
            }`}
          ></div>
        </div>
      </label>
    </>
  )
}

export default ToggleButton
