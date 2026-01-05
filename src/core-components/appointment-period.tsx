import Icon from '../components/icon'
import Text from '../components/text'
import SunIcon from '../assets/icons/sun.svg?react'
import Appointment from './appointment'
import type { Appointment as AppointmentType } from '../models/appointment'

interface AppointmentPeriodProps {
  period: string
  periodTime: string
  appointments: AppointmentType[]
}

export default function AppointmentPeriod({
  period,
  periodTime,
  appointments,
}: AppointmentPeriodProps) {
  return (
    <div className="flex flex-col border border-gray-600 rounded-lg">
      <div className="flex flex-row gap-3 items-center justify-evenly px-5 py-4">
        <Icon svg={SunIcon} className="h-5 w-5 fill-yellow-base" />
        <Text variant="text-sm" className="text-gray-300 flex-1">
          {period}
        </Text>
        <Text variant="text-sm" className="text-gray-300">
          {periodTime}
        </Text>
      </div>

      <div className="h-px bg-gray-600 w-full" />

      <div className="flex flex-col items-center justify-center p-5">
        {appointments.length > 0 ? (
          appointments.map((appointment) => (
            <Appointment key={appointment.id} appointment={appointment} />
          ))
        ) : (
          <div className="flex flex-col items-start justify-center w-full">
            <Text variant="text-sm" className="text-gray-300">
              Você ainda não tem agendamentos cadastrados nesse período.
            </Text>
          </div>
        )}
      </div>
    </div>
  )
}
