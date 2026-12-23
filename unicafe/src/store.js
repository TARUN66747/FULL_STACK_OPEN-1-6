import { create } from 'zustand'




 export const useVotestore = create(set => ({
  good : 0,
  bad:0,
  neutral:0,

  actions: ({
    increamentG : () =>set(state => ({ good : state.good + 1})),
    increamentB : () =>set(state => ({ bad : state.bad + 1})),
    increamentN : () =>set(state => ({ neutral : state.neutral + 1})),
   
  })
}))

export default useVotestore;

