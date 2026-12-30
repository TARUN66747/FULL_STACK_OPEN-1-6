import {useQuery , useMutation , useQueryClient} from '@tanstack/react-query'
import { getAnecdotes,updateAnecdote,createAnecdote } from '../requests'
// import { useContext } from 'react'
import {useNotify} from '../NotificationContext'
export const useAnecdotes = () =>{
    const {  changeNotification } = useNotify()
 
    const queryClient = useQueryClient()

    const result = useQuery({
        queryKey:['anecdotes'],
        queryFn: getAnecdotes,
        refetchOnWindowFocus: false
    })

    const newAnecdoteMutation = useMutation({
      mutationFn: createAnecdote,
      onSuccess: (newAnecdote)=>{
        const Anecdote = queryClient.getQueryData(['anecdotes'])
        queryClient.setQueryData(['anecdotes'], Anecdote.concat(newAnecdote))
      },
      onError: (error) => {
        changeNotification(error.message)
  }
    })

    const updateAnecdoteMutation = useMutation({
        mutationFn:updateAnecdote,
        onSuccess: () =>{
            queryClient.invalidateQueries({queryKey:['anecdotes']})
        }
    })

    return {
        anecdotes : result.data,
        isPending: result.isPending,
        addAnecdotee : (content)=>newAnecdoteMutation.mutate({content,votes:0}),
        updateAnecdoteVote : (anecdote)=>updateAnecdoteMutation.mutate({...anecdote,votes: anecdote.votes+1}),
        isError : result.isError

    }
}