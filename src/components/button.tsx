import { cx } from 'class-variance-authority'

interface ButtonProps {
  text: string
  disabled?: boolean
  onClick: () => void
  className?: string
}

export default function Button({
  text,
  disabled,
  onClick,
  className,
}: ButtonProps) {
  return (
    <button
      className={cx(
        'px-4 rounded-lg bg-yellow-base text-gray-900 py-2 border-2 border-transparent',
        disabled
          ? 'opacity-30 cursor-not-allowed'
          : 'hover:border-2 hover:border-yellow-light hover:cursor-pointer',
        className,
      )}
      onClick={onClick}
    >
      {text}
    </button>
  )
}
