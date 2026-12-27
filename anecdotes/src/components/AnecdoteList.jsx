import { useAnecdotes , useAnecdoteActions ,useFilter} from "../store"

export const AnecdoteList = () =>{

  const anecdotes = useAnecdotes()
  const {addVote,changeDisplaysetter,changeNotimessage,removeAnecdote} = useAnecdoteActions()
  const filter = useFilter()

  const voteAdder = async (anecdote) =>{
               await addVote(anecdote.id)
               changeNotimessage(`you voted '${anecdote.content}'`)
               changeDisplaysetter(true)
                  setTimeout(() => {
                    changeDisplaysetter(false)
                    changeNotimessage('')},5000)    
  }
  
  const displayOfAnecdotes = () =>{
    if(filter.trim().toLowerCase().length === 0){
      return (
        anecdotes.toSorted((a,b) => b.votes - a.votes).map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => voteAdder(anecdote)}>vote</button>
            {(anecdote.votes ===0) && (<button onClick = {() => removeAnecdote(anecdote)}>delete</button>)}
          </div>
        </div>
      ))
      )}
      else {
        return (
        anecdotes
           .filter((a) => a.content.toLowerCase().includes(filter.trim().toLowerCase()))
           .toSorted((a, b) => b.votes - a.votes).map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => voteAdder(anecdote)}>vote</button>
            {(anecdote.votes===0) && (<button onClick = {() => removeAnecdote(anecdote)}>delete</button>)}
          </div>
        </div>
      ))
      )
      }
    }
    return (
    <>
      {displayOfAnecdotes()}
    </>
  )

  }

  
