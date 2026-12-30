import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useAnecdotes } from './hooks/useAnecdotes'
import {useNotify} from './NotificationContext'
// import { useContext } from 'react'
// import { NotificationContextProvider } from './NotificationContext'

const App = () => {
  const { isPending, isError, anecdotes, updateAnecdoteVote } = useAnecdotes()
  const {isVoted} = useNotify()
  const handleVote = (anecdote) => {
    updateAnecdoteVote(anecdote)
    isVoted(anecdote)
    console.log('voteadded')
  }

  if (isPending) {
    return <div>loading data...</div>
  }

  if (isError) {
    return <div>anecdote service not available due to problems in server</div>
  }

  return (
   
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
   
  )
}

export default App