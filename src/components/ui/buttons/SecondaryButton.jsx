import React from 'react'

const SecondaryButton = ({children, className=""}) => {
  return (
    <button className={`w-full sm:w-auto text-center border border-white/20 hover:border-blue-400 hover:text-blue-400 transition px-6 py-4 rounded-full text-white font-medium hover:scale-105 active:scale-95 ${className}`}>
        {children}
    </button>
  )
}

export default SecondaryButton
