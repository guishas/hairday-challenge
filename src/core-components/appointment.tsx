import Text from '../components/text'
import Icon from '../components/icon'
import TrashIcon from '../assets/icons/trash.svg?react'
import type { Appointment } from '../models/appointment'
import useAppointments from '../hooks/use-appointments'

interface AppointmentProps {
  appointment: Appointment
}

export default function Appointment({ appointment }: AppointmentProps) {
  const { deleteAppointment } = useAppointments()

  return (
    <div className="flex flex-row gap-5 items-center py-1 w-full">
      <Text variant="title-md" className="text-gray-200">
        {appointment.time}
      </Text>
      <Text variant="text-md" className="text-gray-200 flex-1">
        {appointment.clientName}
      </Text>
      <Icon
        svg={TrashIcon}
        className="h-4 w-4 fill-yellow-base hover:fill-yellow-dark hover:cursor-pointer"
        onClick={() => deleteAppointment(appointment.id)}
      />
    </div>
  )
}
