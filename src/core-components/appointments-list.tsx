import { useState } from 'react'
import Text from '../components/text'
import DatePicker from '../components/datepicker'
import AppointmentPeriod from './appointment-period'
import useAppointments from '../hooks/use-appointments'

export default function AppointmentsList() {
  const [selectedTime, setSelectedTime] = useState<string>(
    new Date().toISOString().split('T')[0],
  )

  const { getAppointmentsByDate } = useAppointments()

  const appointments = getAppointmentsByDate(selectedTime)

  return (
    <div className="flex flex-col gap-8 px-28 py-20 flex-1">
      <div className="flex flex-row gap-3">
        <div className="flex flex-col gap-1 flex-1">
          <Text variant="title-lg" className="text-gray-100">
            Sua agenda
          </Text>
          <Text variant="text-sm" className="text-gray-300">
            Consulte os seus cortes de cabelo agendados por dia.
          </Text>
        </div>

        <DatePicker
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3">
        <AppointmentPeriod
          period="Manhã"
          periodTime="09h-12h"
          appointments={appointments.morning}
        />
        <AppointmentPeriod
          period="Tarde"
          periodTime="13h-16h"
          appointments={appointments.afternoon}
        />
        <AppointmentPeriod
          period="Noite"
          periodTime="19h-21h"
          appointments={appointments.evening}
        />
      </div>
    </div>
  )
}
