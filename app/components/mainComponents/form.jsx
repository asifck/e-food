"use client"
import React from 'react'
import Select from '../Ui/Select';
import QuantityCounter from '../Ui/quantyCounter';

function Form({formStyle,action, formStructure, food}) {
  const [message, setMessage] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [user, setUser] = React.useState(false)
  const [cartData, setCartData] = React.useState({
    foodId: food.id,
    quantity: 1,
    amount: null,
  });
  const handleSubmit = async (e) => {
    e.preventDefault()
    

    if (!cartData.amount) {
      setMessage({ type: 'error', text: 'Amount is required' })
      return
    }
    
    setLoading(true)
    if(user){
    try {

      const payload = { ...cartData }
      console.log('Payload:', payload)
       alert(`Payload: ${JSON.stringify(payload)}`)
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const body = await res.json()
      if (!res.ok) throw new Error(body?.error || 'Failed to create')

      setMessage({ type: 'success', text: body.message || 'Created successfully' })
      setCartData({
        foodId: '',
        description: '',
        info: '',
        price: { portions: { quarter: '', half: '', full: '' }, options: { vegAndMeat: '', fullMeat: '' } }
      })
      if (fileRef.current) fileRef.current.value = ''
      fetchList()
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'An error occurred' })
    } finally {
      setLoading(false)
    }
    }else {
      alert('Please login to add items to the cart');
    }
  }
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCartData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  
  return (
    <div>
        <form className='w-100' onSubmit={(e) => handleSubmit(e)}>
            <div className={`${formStyle}  my-2 align-items-center justify-content-between`}>
              <Select food={food} onChange={handleChange} cartData={cartData} />
              <QuantityCounter onChange={handleChange} />
            </div>
            <button type="submit" className="mx-2 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"> 
                {action}
            </button>
        </form>
    </div>
  )
}

export default Form