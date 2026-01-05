import { useRef } from 'react'
import { cx } from 'class-variance-authority'
import { textVariants } from './text'
import CalendarIcon from '../assets/icons/calendar.svg?react'
import CaretDownIcon from '../assets/icons/caret-down.svg?react'
import Icon from './icon'

interface DatePickerProps {
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleContainerClick = () => {
    if (inputRef.current) {
      inputRef.current.showPicker?.()
      inputRef.current.focus()
    }
  }

  return (
    <div
      className="relative cursor-pointer"
      onClick={handleContainerClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleContainerClick()
        }
      }}
    >
      <Icon
        svg={CalendarIcon}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 fill-yellow-base pointer-events-none z-10"
      />
      <input
        ref={inputRef}
        type="date"
        value={value}
        onChange={onChange}
        className={cx(
          textVariants({ variant: 'text-md', className: 'text-gray-200' }),
          'border border-solid border-gray-500 rounded-lg bg-transparent outline-none p-3 pl-10 pr-10 focus:border-yellow-dark w-full cursor-pointer scheme-dark',
          '[&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-3 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:w-5 [&::-webkit-calendar-picker-indicator]:h-5 [&::-webkit-calendar-picker-indicator]:cursor-pointer',
        )}
      />
      <Icon
        svg={CaretDownIcon}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 fill-gray-200 pointer-events-none z-10"
      />
    </div>
  )
}
