import type { ComponentProps } from 'react'

export function TextLink({ className = '', ...anchorProps }: ComponentProps<'a'>) {
  return (
    <a
      className={`text-link underline underline-offset-2 transition-colors duration-120 ease-standard hover:text-link-hover ${className}`}
      {...anchorProps}
    />
  )
}
