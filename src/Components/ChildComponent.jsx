import React from 'react'
import SuperChildComponent from './SuperChildComponent'

const ChildComponent = () => {
  return (
    <div>
      <h1>This is Child Component</h1>
      <SuperChildComponent />
    </div>
  )
}

export default ChildComponent
