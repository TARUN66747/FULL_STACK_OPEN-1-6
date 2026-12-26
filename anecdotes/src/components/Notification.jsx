import { useNotificationVar } from "../store"
// import { useShallow } from 'zustand/react/shallow'

const Notification = () => {
  const {notiMessage,displaySetter} = useNotificationVar()
  

  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
    display: displaySetter?"": "none"
  }

  return (
    <div style={style} data-testid="notification">
      {notiMessage}
    </div>
  )
}

export default Notification
