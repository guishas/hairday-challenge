import useLocalStorage from 'use-local-storage'
import type { Appointment } from '../models/appointment'

type Period = 'morning' | 'afternoon' | 'evening'

interface AppointmentsByDate {
  [date: string]: {
    morning: Appointment[]
    afternoon: Appointment[]
    evening: Appointment[]
  }
}

const STORAGE_KEY = 'appointments'

// Determine period from time ID (e.g., '0900', '1300', '1900')
function getPeriodFromTimeId(timeId: string): Period {
  const hour = parseInt(timeId.substring(0, 2), 10)

  if (hour >= 9 && hour <= 12) {
    return 'morning'
  } else if (hour >= 13 && hour <= 16) {
    return 'afternoon'
  } else if (hour >= 19 && hour <= 21) {
    return 'evening'
  }

  // Default to morning if time doesn't match any period
  return 'morning'
}

export default function useAppointments() {
  const [appointments, setAppointments] = useLocalStorage<AppointmentsByDate>(
    STORAGE_KEY,
    {},
  )

  function getAppointmentsByDate(date: string): {
    morning: Appointment[]
    afternoon: Appointment[]
    evening: Appointment[]
  } {
    return (
      appointments[date] || {
        morning: [],
        afternoon: [],
        evening: [],
      }
    )
  }

  function createAppointment(appointment: Appointment, timeId?: string) {
    setAppointments((prev) => {
      const date = appointment.date
      // If timeId is provided (e.g., '0900'), use it to determine period
      // Otherwise, parse from the time string (e.g., '09:00')
      const period = timeId
        ? getPeriodFromTimeId(timeId)
        : getPeriodFromTimeId(appointment.time.replace(':', ''))

      const updated = { ...prev }

      if (!updated[date]) {
        updated[date] = {
          morning: [],
          afternoon: [],
          evening: [],
        }
      }

      updated[date] = {
        ...updated[date],
        [period]: [...updated[date][period], appointment],
      }

      return updated
    })
  }

  function deleteAppointment(appointmentId: string) {
    setAppointments((prev) => {
      const updated = { ...prev }

      for (const date in updated) {
        for (const period of ['morning', 'afternoon', 'evening'] as Period[]) {
          const foundIndex = updated[date][period].findIndex(
            (apt) => apt.id === appointmentId,
          )

          if (foundIndex !== -1) {
            updated[date][period] = updated[date][period].filter(
              (apt) => apt.id !== appointmentId,
            )
            return updated
          }
        }
      }

      return updated
    })
  }

  return {
    appointments,
    getAppointmentsByDate,
    createAppointment,
    deleteAppointment,
  }
}
