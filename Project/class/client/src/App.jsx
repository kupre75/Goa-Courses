import React, { useEffect } from 'react'

const App = () => {
  useEffect(()=> {
    const URL = "localhost:8000/orders"
    const featch = async () => {
      const resp = await fetch(URL, {
        method: "GET",
      })
      const res = await res.json();
      console.log(resp)
    }
    featch();

  }, [])

  return (
    <div>
      
    </div>
  )
}

export default App
