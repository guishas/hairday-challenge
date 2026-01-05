import { cx } from 'class-variance-authority'
import { textVariants } from './text'
import UserIcon from '../assets/icons/user.svg?react'
import Icon from './icon'

interface InputProps {
  placeholder: string
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  className?: string
}

export default function Input({
  placeholder,
  value,
  onChange,
  className,
}: InputProps) {
  return (
    <div className="relative">
      <Icon
        svg={UserIcon}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 fill-yellow-base"
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={cx(
          textVariants({ variant: 'text-md', className: 'text-gray-200' }),
          'border border-solid border-gray-500 rounded-lg bg-transparent outline-none p-3 pl-10 focus:border-yellow-dark',
          className,
        )}
      />
    </div>
  )
}
