import React from 'react'
import { cn } from '@/lib/utils'

const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={cn('mx-auto w-full max-w-7xl px-3 md:px-6 xl:px-0', className)}>
      {children}
    </div>
  )
}

export default Container