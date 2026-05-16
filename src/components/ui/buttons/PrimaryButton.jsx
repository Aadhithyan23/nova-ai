import React from 'react'

const PrimaryButton = ({children,className=""}) => {
  return (
    <button className={`w-full sm:w-auto text-center bg-blue-600 hover:bg-blue-700 transition px-6 rounded-full text-white font-medium hover:scale-105 active:scale-95 cursor-pointer ${className}`}>
        {children}
    </button>
  )
}

export default PrimaryButton
