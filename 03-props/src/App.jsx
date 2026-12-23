import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className="parent">
      <Card user="Alice" age={25} />
      <Card user="Bob" age={30} />
    </div>
  )
}

export default App