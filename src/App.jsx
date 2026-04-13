import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [url, seturl] = useState('')
  const [num, setnum] = useState(0)

  async function getData(){
    const response=await axios.get('https://api.thecatapi.com/v1/images/search')
// console.log(response)
   seturl(response.data[0].url)
  }

  useEffect(function(){
    getData()

  },[num])
  localStorage.clear()
  return (

    <div>
       <img src={url} alt="" />
      <h1>{num}</h1>
  <button onClick={()=>setnum(num+1)}>Click me</button>
      
    </div>
  )
}

export default App
