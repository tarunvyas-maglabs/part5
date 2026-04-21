import { Alert } from '@mui/material'

const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  return (
    <Alert type={notification.type}>
      {notification.text}
    </Alert>
  )
}

export default Notification