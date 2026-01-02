import React, { useState } from 'react'
import axios from 'axios'
import Card1 from './components/Card1'
import Card2 from './components/Card2'

const App = () => {
  const [base, setBase] = useState('')
  const [target, setTarget] = useState('')
  const [result, setResult] = useState('')


  async function submitHandler(e) {
    e.preventDefault()

    const response = await axios.get(`https://v6.exchangerate-api.com/v6/68c24844cf7bf124345d5796/latest/${base.toUpperCase()}`)

    setResult(response.data.conversion_rates[target.toUpperCase()])

    
    console.log(response)
    console.log(base.toUpperCase())
  }



  return (
    <div className='app-wrapper'>
      <Card1 base={base} setBase={setBase} setTarget={setTarget} target={target} submitHandler={submitHandler}/>
      <Card2 base={base} target={target} result={result}  />

    </div>
  )
}

export default App
