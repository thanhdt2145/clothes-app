import React from 'react'

const Chip = ({label, className}:{label: string, className?: string}) => {
  return (
    <span className={`px-1.5 md:px-3 rounded-lg leading-4 md:leading-8 text-white text-xs ${className}`}>
        {label}
    </span>
  )
}

export default Chip