import React from 'react'
import {useRef,useState,useEffect} from 'react'
const App = () => {
  const [name, setName] = useState("")
  let  counter=useRef(0);
  useEffect(() => {
  counter.current++;
  })
  
  return (
    <div>
      <input type="text" placeholder='Enter your name' onChange={(e)=>{setName(e.target.value)}}/>
      <h1>{counter.current}</h1>

    </div>
  )
}

export default App