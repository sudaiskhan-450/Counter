import React, { useState } from 'react'


const CounterApp = () => {

    const [count, setCount] = useState(0)

    const increaseNum = () =>{
        setCount (count+1)
        }

        
    const decreaseNum = () =>{
        setCount (count-1)
        }

    const reset = () =>{
        setCount (0)
        }

         const multiply5 = () =>{
        setCount (count*5)
        }
  return (

    <div className=' bg-gray-900 w-screen h-screen m-0 p-0'>
    <div className='mx-15 p-15'>
     <h1 className='bg-gray-400 w-fit min-w-35 h-30 flex mx-10 text-8xl rounded-2xl ml-90 justify-center content-center'>{count}</h1>
    </div>


    <div className='ml-90 text-gray-300  gap-10 flex mb-100'>
     <button onClick={increaseNum} className='w-30 text-2xl font-bold bg-violet-500 rounded-xl h-15'>Increase</button>
     
     <button onClick={decreaseNum} className='w-30 text-2xl font-bold bg-violet-500 rounded-xl h-15'>Decrease</button>
     <button onClick={reset} className='w-30 text-2xl font-bold bg-violet-500 rounded-xl h-15'>Reset</button>
    </div>
    


    </div>
  )
}

export default CounterApp
