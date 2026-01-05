import { useState } from 'react'
import Input from '../components/input'
import Text from '../components/text'
import Button from '../components/button'
import Icon from '../components/icon'
import SunIcon from '../assets/icons/sun.svg?react'
import TrashIcon from '../assets/icons/trash.svg?react'
import UserIcon from '../assets/icons/user.svg?react'
import MoonIcon from '../assets/icons/moon-stars.svg?react'
import TimeSelector from '../components/time-selector'
import DatePicker from '../components/datepicker'

export default function Components() {
  const [input, setInput] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  return (
    <div className="flex flex-col gap-8 items-center justify-center h-screen">
      <h1 className="text-5xl font-bold text-gray-100">Components</h1>

      <div className="flex flex-col gap-2">
        <Text variant="title-lg" className="text-gray-500">
          Large title
        </Text>
        <Text variant="title-md" className="text-gray-400">
          Medium title
        </Text>
        <Text variant="title-sm" className="text-gray-300">
          Small title
        </Text>
        <Text variant="text-md" className="text-gray-200">
          Medium text
        </Text>
        <Text variant="text-sm" className="text-gray-100">
          Small text
        </Text>
      </div>

      <Input
        placeholder="Search"
        value={input}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setInput(event.target.value)
        }}
      />

      <div className="flex flex-col gap-2 items-center">
        <Button text="Click me" onClick={() => {}} />
        <Button text="Click me disabled" disabled onClick={() => {}} />
        <Button text="Click me stretched" className="w-60" onClick={() => {}} />
      </div>

      <div className="flex flex-row gap-2">
        <Icon
          svg={SunIcon}
          className="w-5 h-5 fill-yellow-base hover:fill-yellow-dark cursor-pointer"
        />
        <Icon
          svg={TrashIcon}
          className="w-5 h-5 fill-yellow-base hover:fill-yellow-dark cursor-pointer"
        />
        <Icon
          svg={UserIcon}
          className="w-5 h-5 fill-yellow-base hover:fill-yellow-dark cursor-pointer"
        />
        <Icon
          svg={MoonIcon}
          className="w-5 h-5 fill-gray-100 hover:fill-yellow-dark cursor-pointer"
        />
      </div>

      <div className="flex flex-col gap-2">
        <TimeSelector label="10:00" selected onClick={() => {}} />
        <TimeSelector label="11:00" onClick={() => {}} />
        <TimeSelector label="12:00" onClick={() => {}} />
        <TimeSelector label="12:00" disabled onClick={() => {}} />
      </div>

      <DatePicker
        value={date}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          setDate(new Date(e.target.value).toISOString().split('T')[0])
        }}
      />
    </div>
  )
}
