import React from 'react'

const Badge = ({
    children,
    varient = "default",
    className = ""
}) => {
  
   const varients = {
    default: "bg-white/10 text-gray-300",
    success: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    warning: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    danger: "bg-red-500/10 text-red-400 border border-red-500/20",
    info: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
   };

  return (
    <span 
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${varients[varient]} ${className}`}
    >
     {children}
    </span>

  )
}

export default Badge
