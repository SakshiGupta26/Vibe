import React from 'react'

const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type="text",
  name,
  id,
  disabled= false,
  className="",
  }) => {
  return (
    <div className='w-full'>
      {
        label && (
          <label 
          htmlFor={id || name}
          className='mb-2 block text-sm font-mediumtext-gray-300'
          >
            {label}
          </label>
        )
      }
      <input 
      id={id || name}
      name={name}
      type = {type}
      value = {value}
      onChange = {onChange}
      placeholder = {placeholder}
      disabled = {disabled}
      className={`
        w-full rounded-lg
        border-4 border-[#ffffffee]
        px-4 py-3
        text-sm  text-black
        online-none
        placeholder:text-gray-500
        
        ${className}
        `}
      />
    </div>
  )
}

export default Input
