import { useAnecdotes , useAnecdoteActions } from "./store"

const App = () => {
  const anecdotes = useAnecdotes()
  const {addVote, addAnecdote} = useAnecdoteActions()

  const addNote = (e) => {    
    e.preventDefault()    
    const content = e.target.anecdote.value    
    addAnecdote(content)    
    e.target.reset()  
  } 

  return (
    <div>
      <h2>Anecdotes</h2>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => addVote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
      <h2>create new</h2>
      <form onSubmit={addNote}>
        <div>
          <input data-testid="new" name='anecdote' />
        </div>
        <button type="submit" >create</button>
      </form>
    </div>
  )
}

export default App
