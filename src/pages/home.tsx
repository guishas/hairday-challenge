import CreateAppointment from '../core-components/create-appointment'
import AppointmentsList from '../core-components/appointments-list'

export default function Home() {
  return (
    <div className="flex flex-row gap-3">
      <CreateAppointment />
      <AppointmentsList />
    </div>
  )
}
