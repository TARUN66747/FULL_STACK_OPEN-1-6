import  useVotestore  from "../store"

const Buttons = () => {
   const { increamentB,increamentG,increamentN} = useVotestore(state => state.actions)
  return (
    <div>
      <h2>give feedback</h2>
      <button onClick={increamentG}>good</button>
      <button onClick={increamentN}>neutral</button>
      <button onClick={increamentB}>bad</button>
    </div>
  )
}

export default Buttons
