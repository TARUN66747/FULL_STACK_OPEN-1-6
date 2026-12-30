import { useAnecdotes } from '../hooks/useAnecdotes'
import {useNotify} from '../NotificationContext'
// import { useContext } from 'react'

const AnecdoteForm = () => {

  const { isCreated } = useNotify()
  const {addAnecdotee} = useAnecdotes()

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    addAnecdotee(content)
    isCreated(content)
    event.target.reset()
    console.log('new anecdote')
  }



  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm