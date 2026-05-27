import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'
import './my.css'

const Weather = () => {
  const key = '2a220a2c07f7bf1c858566921a7c0fd1'

  const [city, setCity] = useState('')
  const ref = useRef()
  const [weather, setWeather] = useState(null)
  function cityhandler(e) {
    setCity(ref.current.value)
  }

  async function getWeather() {

    try {
      let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2a220a2c07f7bf1c858566921a7c0fd1&units=metric`)
      let data = await res.json()
      console.log(data)
      setWeather(data)
      ref.current.value = ''

    }
    catch (err) {
      console.log(err)
    }




  }

  return (
    <div>
      <div className="main">
        <div className='headingw'>
          <p><strong> Weather forecasting</strong></p>
        </div>
        <div>
          <input ref={ref} className='InputCity' type='text' placeholder='Enter city' onChange={cityhandler} />
          <button className='getWeather' onClick={getWeather}>Get Weather</button>
        </div>
   {
  weather && (
    <div className='weatherData'>

      <p>
        <strong>City:</strong> {weather?.name}
      </p>

      <p>
        <strong>Temperature:</strong> {weather?.main?.temp} °C
      </p>

      <p>
        <strong>Humidity:</strong> {weather?.main?.humidity}%
      </p>

      <p>
        <strong>Wind Speed:</strong> {weather?.wind?.speed} km/h
      </p>

    </div>
  )
}



      </div>
    </div>
  )
}

export default Weather
