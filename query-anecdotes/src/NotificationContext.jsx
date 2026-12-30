import { createContext ,useState,useContext} from 'react'

const NotificationContext = createContext()

export default NotificationContext

export const NotificationContextProvider = (props)=>{
     const [message,setMesage] = useState('')
      const isVoted = (anecdote)=>{
      setMesage(`anecdote '${anecdote.content}' voted`)
      setTimeout(()=>{
        setMesage('')
      },5000)
      }
      const isCreated = (content)=>{
        setMesage(`anecdote '${content}' is created`)
       setTimeout(()=>{
        setMesage('')
      },5000)
      }

      const changeNotification = (text) => {
             setMesage(text)
                setTimeout(() => {
                setMesage('')
                }, 5000)
        }
      return(
        <NotificationContext.Provider value={{message,isCreated,isVoted,changeNotification}}>
            {props.children}
        </NotificationContext.Provider>
      )
}

export const useNotify = () => {
  return useContext(NotificationContext)
}