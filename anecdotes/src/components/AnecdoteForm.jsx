 import {  useAnecdoteActions } from "../store"
//  import { createNew } from "../services/anectodes"
 
 

export const AnecdoteForm = () =>{
    // const {notiMessage , displaySetter} = useNotificationVar()
    const {addAnecdote, changeNotimessage ,changeDisplaysetter} = useAnecdoteActions()
    const addNote = async (e) => {    
    e.preventDefault()    
    const content = e.target.anecdote.value   
    e.target.reset()   
    await addAnecdote(content)
    changeNotimessage(`you added '${content}'`)
    changeDisplaysetter(true)
    setTimeout(() => {
      changeDisplaysetter(false)
      changeNotimessage('')},5000)    
    
  } 
    return (
      <form onSubmit={addNote}>
        <h2>create new</h2>
        <div>
          <input data-testid="new" name='anecdote' />
        </div>
        <button type="submit" >create</button>
      </form>
    )
}