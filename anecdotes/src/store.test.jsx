import { beforeEach, describe, expect, it ,vi,afterEach} from 'vitest'
import { renderHook, act,render,screen ,cleanup} from '@testing-library/react'
// import '@testing-library/jest-dom/vitest'
// import {useCounterStore} from './store'
import * as anecdoteService from './services/anectodes'
import { useAnecdoteStore ,useAnecdoteActions,useAnecdotes} from './store'
import { AnecdoteList } from './components/AnecdoteList'

vi.mock('./services/anectodes', () => ({
   
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
  
}))

// import noteService from './services/notes'
// import useNoteStore, { useNotes, useFilter, useNoteActions } from './store'

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes : [], filter: '' })
  vi.clearAllMocks()
})

describe('useNoteActions', () => {
  it('initialize loads anecdotes from service', async () => {
    const mockNotes = [{ id: 1554456, content: 'Test'}]
    await anecdoteService.getAll.mockResolvedValue(mockNotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize(mockNotes)
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())
    expect(anecdoteResult.current).toEqual(mockNotes)
  })

  it('returns anecdotes sorted descending by votes', async ()=>{
    const unsortedAnecdotes = [
    { id: '1', content: 'Lowest votes', votes: 1 },
    { id: '2', content: 'Highest votes', votes: 10 },
    { id: '3', content: 'Middle votes', votes: 5 },
    ]

    useAnecdoteStore.setState({anecdotes: unsortedAnecdotes, filter:''})
   render(<AnecdoteList />)

   const items = screen.getAllByText(/votes/)
expect(items[0].textContent).toBe('Highest votes')
expect(items[1].textContent).toBe('Middle votes')
expect(items[2].textContent).toBe('Lowest votes')
  })
  

  it('displays only anecdotes matching the filter', () => {
  const anecdotes = [
    { id: '1', content: 'If it hurts, do it more often', votes: 2 },
    { id: '2', content: 'Adding manpower to a late software project makes it later!', votes: 5 },
    { id: '3', content: 'Debugging is twice as hard as writing the code', votes: 1 },
  ]

  useAnecdoteStore.setState({ anecdotes, filter:'software' })

  render(<AnecdoteList />)

  expect(screen.getByText(/Adding manpower to a late software project makes it later!/)).toBeTruthy()
  expect(screen.queryByText('If it hurts, do it more often')).toBeNull()
  expect(screen.queryByText('Debugging is twice as hard as writing the code')).toBeNull()
})
it('addVote increases the votes of an anecdote', async ()=>{
  const anecdote = { id: '1', content: 'Test anecdote', votes: 0 }
  useAnecdoteStore.setState({ anecdotes: [anecdote] })
  anecdoteService.update.mockResolvedValue({ ...anecdote, votes: 1 })

  const { result } = renderHook(() => useAnecdoteActions())

  await act(async () => {
    await result.current.addVote('1')
  })

  const { result: anecdoteResult } = renderHook(() => useAnecdotes())
  expect(anecdoteResult.current[0].votes).toBe(1)
})
  })
afterEach(()=>cleanup())