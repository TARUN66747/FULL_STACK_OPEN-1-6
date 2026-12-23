import  useVotestore  from "../store"

import { useShallow } from 'zustand/react/shallow'

const Statistics = () => {
  const { good, bad, neutral } = useVotestore(
    useShallow(state => (
      {
      good: state.good,
      bad: state.bad,
      neutral: state.neutral,
    }
  )
))

  
  const average = (good+bad+neutral) === 0 ? 0 : (good * 1 + bad * -1) /  (good+bad+neutral)
  const positive = (good+bad+neutral) === 0 ? 0 : (good / (good+bad+neutral)) * 100

  
  return (
    <div>
      <h2>statistics</h2>
      <table>
        <tbody>
          <tr><td>good</td><td>{good}</td></tr>
          <tr><td>neutral</td><td>{neutral}</td></tr>
          <tr><td>bad</td><td>{bad}</td></tr>
          <tr><td>all</td><td>{good+bad+neutral}</td></tr>
          <tr><td>average</td><td>{average}</td></tr>
          <tr><td>positive</td><td>{positive} %</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export default Statistics
