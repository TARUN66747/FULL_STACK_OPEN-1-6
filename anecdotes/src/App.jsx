
import {AnecdoteForm}  from "./components/AnecdoteForm"
import { AnecdoteList } from "./components/AnecdoteList"
import Filter from "./components/Filter"
import { useEffect } from "react"
import { getAll } from "./services/anectodes"
import { useAnecdoteActions } from "./store"
import Notification from "./components/Notification"

const App = () => {
  const {initialize} = useAnecdoteActions()
  
  useEffect(() => {
    getAll().then(notes => initialize(notes))
  }, [initialize])
  
  return (
    <div>
    <h2>Anecdotes</h2>
    <Notification/>
    <Filter/>
    <AnecdoteList/>
    <AnecdoteForm/>
    </div>
  )
}

export default App
