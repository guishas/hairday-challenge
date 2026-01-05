import { cx } from 'class-variance-authority'
import Text from './text'

interface TimeSelectorProps {
  label: string
  disabled?: boolean
  selected?: boolean
  onClick: () => void
}

export default function TimeSelector({
  label,
  disabled,
  selected,
  onClick,
}: TimeSelectorProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cx(
        'border rounded-lg px-5 py-2',
        !disabled &&
          !selected &&
          'bg-gray-600 border-transparent hover:bg-gray-500 hover:cursor-pointer',
        disabled &&
          'cursor-not-allowed bg-transparent border border-solid border-gray-600',
        selected && 'bg-gray-600 border border-yellow-base',
      )}
    >
      <Text
        variant="text-md"
        className={cx(
          !selected && !disabled && 'text-gray-100',
          selected && 'text-yellow-base',
          disabled && 'text-gray-500',
        )}
      >
        {label}
      </Text>
    </button>
  )
}
