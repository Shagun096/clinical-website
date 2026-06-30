export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidPhone(phone) {
  return /^[+]?[\d\s-]{7,15}$/.test(phone)
}

export function validateAppointmentForm(values) {
  const errors = {}
  if (!values.name?.trim()) errors.name = 'Please enter your name'
  if (!values.phone?.trim()) errors.phone = 'Please enter your phone number'
  else if (!isValidPhone(values.phone)) errors.phone = 'Please enter a valid phone number'
  if (values.email && !isValidEmail(values.email)) errors.email = 'Please enter a valid email'
  if (!values.service) errors.service = 'Please select a service'
  if (!values.date) errors.date = 'Please choose a preferred date'
  return errors
}
