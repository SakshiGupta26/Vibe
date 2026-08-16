import React from 'react'

const Card = ({
  children,
  className ="",
  padding = true,
}) => {
  return (
    <div
    className={`
      rounded-2xl border border-white/10 bg-white/3 backdrop-blur-sm ${padding ? "p-5" : ""} ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
