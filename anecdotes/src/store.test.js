import { beforeEach, describe, expect, it ,vi} from 'vitest'
import { renderHook, act } from '@testing-library/react'
// import {useCounterStore} from './store'
import * as anecdoteService from './services/anectodes'
import { useAnecdoteStore ,useAnecdoteActions,useAnecdotes} from './store'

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
  it('initialize loads notes from service', async () => {
    const mockNotes = [{ id: 1554456, content: 'Test'}]
    await anecdoteService.getAll.mockResolvedValue(mockNotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize(mockNotes)
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())
    expect(anecdoteResult.current).toEqual(mockNotes)
  })

//   it('add appends a new note', async () => {
//     const newNote = { id: 2, content: 'New note', important: false }
//     noteService.createNew.mockResolvedValue(newNote)

//     const { result } = renderHook(() => useNoteActions())

//     await act(async () => {
//       await result.current.add('New note')
//     })

//     const { result: notesResult } = renderHook(() => useNotes())
//     expect(notesResult.current).toContainEqual(newNote)
//   })

//   it('toggleImportance flips important flag', async () => {
//     const note = { id: 1, content: 'Test', important: false }
//     useNoteStore.setState({ notes: [note] })
//     noteService.update.mockResolvedValue({ ...note, important: true })

//     const { result } = renderHook(() => useNoteActions())

//     await act(async () => {
//       await result.current.toggleImportance(1)
//     })

//     const { result: notesResult } = renderHook(() => useNotes())
//     expect(notesResult.current[0].important).toBe(true)
  })
