import { useAnecdoteActions } from "../store"

const Filter = () => {
  const {changefilter } = useAnecdoteActions()
  const handleChange = (event) => {
   changefilter(event.target.value)
  }
  const style = {
    marginBottom: 10
  }

  return (
    <div style={style}>
      filter <input onChange={handleChange} data-testid="filter" />
    </div>
  )
}

export default Filter