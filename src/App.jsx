import React, { useState } from 'react'
import Weather from './components/Weather'

const App = () => {

  const [weatherType, setWeatherType] = useState("clear")

  return (
    <div className={`app ${weatherType}`}>
      <Weather setWeatherType={setWeatherType}/>
    </div>
  )
}

export default App