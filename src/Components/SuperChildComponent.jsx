import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement } from '../redux/CounterSlice'

const SuperChildComponent = () => {
  const dispatch = useDispatch()
  const { count } = useSelector((state) => state.Counter)
  const [value, setValue] = React.useState(0)

  return (
    <div>
      <h1>This is Super Child Component: {count}</h1>

      <button
      className='bg-red-400 rounded py-3 px-4'
       onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button
      className='bg-yellow-400 rounded py-3 px-4' 
      onClick={() => dispatch(decrement())}>
        Decrement
      </button>

    </div>
  )
}

export default SuperChildComponent
