import React from 'react'

function QuantityCounter({ onChange }) {
  return (
    <div>
        <input onChange={onChange} type="number" min="1" max="10" defaultValue="1" className=" h-10 w-16 text-center border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-pink-600"/>
    </div>
  )
}

export default QuantityCounter