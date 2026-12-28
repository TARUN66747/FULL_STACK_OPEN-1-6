
import { create } from 'zustand'
import { createNew , update,remove} from './services/anectodes'


export const useAnecdoteStore = create((set,get) => ({
  anecdotes: [],
  // anecdotes: anecdotesAtStart.map(asObject),
  notificationVar:{
    notiMessage:'',
    displaySetter: false
  },
  filter:'',
  actions: {
    addVote : async id =>{ 
      const newAnecdote = get().anecdotes.find(anecdote => anecdote.id === id)
      await update(id,{...newAnecdote,votes : newAnecdote.votes+1})
      set(      
      state => ({        
        anecdotes: state.anecdotes.map(anecdote =>          
          anecdote.id === id ? { ...anecdote, votes : anecdote.votes+1 } : anecdote          
        )      
      })    
    ) },
    addAnecdote : async (anecdote) =>{
      const newAnecdote = await createNew(anecdote)
      set(state=>({
        anecdotes : [...state.anecdotes, newAnecdote]
        // anecdotes : [...state.anecdotes, asObject(anecdote)]
      }))
    },
    changefilter : str =>{
      set(state => ({filter : str}))
    } ,
    initialize: anecdotes => set(() => ({ anecdotes })) ,
    
changeNotimessage: (message) => {
  set((state) => ({
    notificationVar: {
      ...state.notificationVar,
      notiMessage: message
    }
  }))
},
changeDisplaysetter: (isVisible)=>{
  set((state)=>({
    notificationVar:{
      ...state.notificationVar,
      displaySetter : isVisible 
    }}
  ))
  },
  removeAnecdote : async (anecdote)=>{
    if(anecdote.votes===0){
     await remove(anecdote.id)
     set((state)=>({anecdotes:(state.anecdotes.filter((anec) => anec.id !== anecdote.id))}))
    }
  }

    
  }
  
}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
export const useNotificationVar = () => useAnecdoteStore((state)=> state.notificationVar)
