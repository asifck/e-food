'use client'
import React from 'react'
import useHandler from '../../hooks/useHandler'

function Select({ food, onChange,cartData }) {
 
  return (
    <div className="mx-2 ">
      <select name='amount' value={cartData.amount??""} onChange={onChange} id="priceSelect" className="h-10 form-select bg-black text-white rounded-md px-2 py-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-white focus:border-white">
        {/* Options */}
        {food?.price?.options && (
          <optgroup label="Options">
            {Object.entries(food.price.options).map(([key, value]) => (
              <option key={key} value={value}>
                {key.replace(/([A-Z])/g, ' $1')} - ₹{value}
              </option>
            ))}
          </optgroup>
        )}

        {/* Portions */}
        {food?.price?.portions && (
          <optgroup label="Portions">
            {Object.entries(food.price.portions).map(([key, value]) => (
              <option key={key} value={value}>
                {key.charAt(0).toUpperCase() + key.slice(1)} - ₹{value}
              </option>
            ))}
          </optgroup>
        )}
      </select>
    </div>
  )
}

export default Select
