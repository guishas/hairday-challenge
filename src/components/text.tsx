import { cva, type VariantProps } from 'class-variance-authority'
import type { JSX } from 'react'
import React from 'react'

export const textVariants = cva('font-sans text-gray-100', {
  variants: {
    variant: {
      'title-lg': 'text-[2rem] font-bold leading-6',
      'title-md': 'text-[1rem] font-bold leading-6',
      'title-sm': 'text-sm font-bold leading-5',
      'text-md': 'text-[1rem] leading-6 font-normal',
      'text-sm': 'text-sm leading-5 font-normal',
    },
    defaultVariants: {
      variant: 'text-md',
    },
  },
})

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof JSX.IntrinsicElements
  className?: string
  children?: React.ReactNode
}

export default function Text({
  as = 'span',
  variant,
  className,
  children,
  ...props
}: TextProps) {
  return React.createElement(
    as,
    {
      className: textVariants({ variant, className }),
      ...props,
    },
    children,
  )
}
