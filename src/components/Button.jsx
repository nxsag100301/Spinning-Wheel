import React, { forwardRef } from 'react'
import { cn } from '../lib/utils'

const Button = forwardRef(({ className, children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      {...props}
      className={cn(
        'px-4 sm:px-6 py-2 text-sm sm:text-lg bg-blue-600 text-white rounded-lg disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed',
        className
      )}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'

export default Button
