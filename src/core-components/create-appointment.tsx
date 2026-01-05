import { useState } from 'react'
import DatePicker from '../components/datepicker'
import Text from '../components/text'
import TimeSelector from '../components/time-selector'
import Input from '../components/input'
import Button from '../components/button'
import useAppointments from '../hooks/use-appointments'
import LogoIcon from '../assets/images/logo.svg?react'
import Icon from '../components/icon'

const times = {
  morning: {
    name: 'Manhã',
    times: [
      { id: '0900', time: '09:00' },
      { id: '1000', time: '10:00' },
      { id: '1100', time: '11:00' },
      { id: '1200', time: '12:00' },
    ],
  },
  afternoon: {
    name: 'Tarde',
    times: [
      { id: '1300', time: '13:00' },
      { id: '1400', time: '14:00' },
      { id: '1500', time: '15:00' },
      { id: '1600', time: '16:00' },
    ],
  },
  evening: {
    name: 'Noite',
    times: [
      { id: '1900', time: '19:00' },
      { id: '2000', time: '20:00' },
      { id: '2100', time: '21:00' },
    ],
  },
}

export default function CreateAppointment() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [name, setName] = useState('')
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const { createAppointment, getAppointmentsByDate } = useAppointments()

  // Get appointments for the selected date
  const dayAppointments = getAppointmentsByDate(date)

  // Create a set of taken time IDs (convert '09:00' to '0900')
  const takenTimeIds = new Set<string>()
  Object.values(dayAppointments).forEach((periodAppointments) => {
    periodAppointments.forEach((apt) => {
      const timeId = apt.time.replace(':', '')
      takenTimeIds.add(timeId)
    })
  })

  function handleSubmit() {
    const timeString = `${selectedTime?.substring(0, 2)}:${selectedTime?.substring(2)}`

    createAppointment({
      id: crypto.randomUUID(),
      date,
      time: timeString,
      clientName: name,
    })

    setName('')
    setSelectedTime(null)
    setDate(new Date().toISOString().split('T')[0])
  }

  return (
    <div className="flex flex-col gap-6 p-20 max-w-[498px] bg-gray-700 rounded-lg">
      <div className="bg-gray-600 rounded-br-xl px-5 py-4 w-fit absolute top-0 left-0">
        <Icon svg={LogoIcon} />
      </div>

      <div className="flex flex-col gap-1">
        <Text variant="title-lg" className="text-gray-100">
          Agende um atendimento
        </Text>
        <Text variant="text-sm" className="text-gray-300">
          Selecione data, horário e informe o nome do cliente para criar o
          agendamento.
        </Text>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Text variant="title-md" className="text-gray-200">
            Data
          </Text>
          <DatePicker value={date} onChange={(e) => setDate(e.target.value)} />
        </div>

        <div className="flex flex-col gap-2">
          <Text variant="title-md" className="text-gray-200">
            Horários
          </Text>

          <div className="flex flex-col gap-2">
            <Text variant="text-sm" className="text-gray-300">
              {times.morning.name}
            </Text>
            <div className="flex flex-row gap-2 items-center">
              {times.morning.times.map((time: { id: string; time: string }) => (
                <TimeSelector
                  key={time.id}
                  label={time.time}
                  selected={selectedTime === time.id}
                  disabled={takenTimeIds.has(time.id)}
                  onClick={() => setSelectedTime(time.id)}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Text variant="text-sm" className="text-gray-300">
              {times.afternoon.name}
            </Text>
            <div className="flex flex-row gap-2 items-center">
              {times.afternoon.times.map(
                (time: { id: string; time: string }) => (
                  <TimeSelector
                    key={time.id}
                    label={time.time}
                    selected={selectedTime === time.id}
                    disabled={takenTimeIds.has(time.id)}
                    onClick={() => setSelectedTime(time.id)}
                  />
                ),
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2"></div>
          <Text variant="text-sm" className="text-gray-300">
            {times.evening.name}
          </Text>
          <div className="flex flex-row gap-2 items-center">
            {times.evening.times.map((time: { id: string; time: string }) => (
              <TimeSelector
                key={time.id}
                label={time.time}
                selected={selectedTime === time.id}
                disabled={takenTimeIds.has(time.id)}
                onClick={() => setSelectedTime(time.id)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full">
          <Text variant="title-md" className="text-gray-200">
            Nome do cliente
          </Text>
          <Input
            placeholder="Nome do cliente"
            className="w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <Button
          text="Agendar"
          disabled={!selectedTime || !name}
          onClick={handleSubmit}
        />
      </div>
    </div>
  )
}
