import React, { useState, useRef, useEffect } from 'react'
import AdminLayout from '../layout'

export default function Index() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    info: '',
    categoryId: 1,
    price: {
      portions: { quarter: '', half: '', full: '' },
      options: { vegAndMeat: '', fullMeat: '' }
    }
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [food, setFood] = useState([])
  const [categories, setCategories] = useState([])
  const [listLoading, setListLoading] = useState(false)
  const [listError, setListError] = useState(null)
  const fileRef = useRef()

  // Convert file to Base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result.split(',')[1])
      reader.onerror = reject
      reader.readAsDataURL(file)
    })

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)

    if (!formData.name.trim()) {
      setMessage({ type: 'error', text: 'Name is required' })
      return
    }

    const file = fileRef.current?.files?.[0] || null

    setLoading(true)
    try {
      let imagePath = null
      if (file) {
        const base64 = await toBase64(file)
        imagePath = { name: file.name, type: file.type, data: base64 }
      }

      const payload = { ...formData, imagePath }
      console.log('Payload:', payload)

      const res = await fetch('/api/admin/food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const body = await res.json()
      if (!res.ok) throw new Error(body?.error || 'Failed to create')

      setMessage({ type: 'success', text: body.message || 'Created successfully' })
      setFormData({
        name: '',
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
  }
 
  // Fetch existing food list
  const fetchList = async () => {
    setListError(null)
    setListLoading(true)
    try {
      const res = await fetch('/api/admin/food')
      const body = await res.json()
      if (!res.ok) throw new Error(body?.error || 'Failed to fetch')
      setFood(body.data || [])
    } catch (err) {
      setListError(err.message || 'An error occurred')
    } finally {
      setListLoading(false)
    }
  }
  const fetchCategories = async () => {
    setListError(null)
    setListLoading(true)
    try {
      const res = await fetch('/api/admin/categories')
      const body = await res.json()
      if (!res.ok) throw new Error(body?.error || 'Failed to fetch')
      setCategories(body.data || [])
    } catch (err) {
      setListError(err.message || 'An error occurred')
    } finally {
      setListLoading(false)
    }
  }
   console.log('categories:', categories)

  useEffect(() => {
    fetchList()
    fetchCategories()
  }, [])

  return (
    <AdminLayout>
      <div
        style={{
          maxWidth: '600px',
          margin: '40px auto',
          padding: '32px',
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          fontFamily: 'Arial, sans-serif'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '24px', color: '#333' }}>Add New Food Item</h2>

        <form onSubmit={handleSubmit}>
          {/* Food Name */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Food Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter food name"
              style={inputStyle}
            />
          </div>
          <div className='w-100' style={{marginBottom: '20px'}}>
             <select value={formData.categoryId} onChange={(e)=> setFormData({ ...formData, categoryId: e.target.value })} className='border border-gray-300 rounded-md p-2' style={{ ...inputStyle, minHeight: '50px', resize: 'vertical',width: '100%' }}>
                {categories.map((category)=>{
                   return(
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                   )
                })}
                
             </select>
          </div>
          {/* Description */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter description"
              style={{ ...inputStyle, minHeight: '60px', resize: 'vertical' }}
            />
          </div>

          {/* Info */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Info</label>
            <textarea
              value={formData.info}
              onChange={(e) => setFormData({ ...formData, info: e.target.value })}
              placeholder="Enter info"
              style={{ ...inputStyle, minHeight: '50px', resize: 'vertical' }}
            />
          </div>
          

          {/* Image Upload */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Food Image</label>
            <input type="file" accept="image/*" ref={fileRef} style={{ width: '100%', padding: '8px 0', fontSize: '14px' }} />
          </div>

          {/* Portion Prices */}
          <h4 style={{ marginBottom: '12px', color: '#555' }}>Portion Prices</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
            {['quarter', 'half', 'full'].map((portion) => (
              <div key={portion}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 500 }}>
                  {portion.charAt(0).toUpperCase() + portion.slice(1)}
                </label>
                <input
                  type="number"
                  value={formData.price.portions[portion]}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      price: {
                        ...formData.price,
                        portions: { ...formData.price.portions, [portion]: parseFloat(e.target.value) || '' }
                      }
                    })
                  }
                  placeholder={`Enter ${portion} price`}
                  style={inputStyle}
                />
              </div>
            ))}
          </div>

          {/* Option Prices */}
          <h4 style={{ marginBottom: '12px', color: '#555' }}>Option Prices</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '20px' }}>
            {['vegAndMeat', 'fullMeat'].map((option) => (
              <div key={option}>
                <label style={{ display: 'block', marginBottom: '6px', fontWeight: 500 }}>
                  {option === 'vegAndMeat' ? 'Veg & Meat' : 'Full Meat'}
                </label>
                <input
                  type="number"
                  value={formData.price.options[option]}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      price: {
                        ...formData.price,
                        options: { ...formData.price.options, [option]: parseFloat(e.target.value) || '' }
                      }
                    })
                  }
                  placeholder={`Enter ${option === 'vegAndMeat' ? 'Veg & Meat' : 'Full Meat'} price`}
                  style={inputStyle}
                />
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              background: loading ? '#999' : '#0070f3',
              color: '#fff',
              fontWeight: 600,
              fontSize: '16px',
              borderRadius: '6px',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => { if (!loading) e.target.style.background = '#005bb5' }}
            onMouseOut={(e) => { if (!loading) e.target.style.background = '#0070f3' }}
          >
            {loading ? 'Creating…' : 'Save Food'}
          </button>
        </form>

        {message && (
          <p style={{ marginTop: 16, color: message.type === 'error' ? 'crimson' : 'green' }}>{message.text}</p>
        )}

        {/* Food List */}
        <div style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 12, color: '#333' }}>Food Lists</h3>
          {listLoading && <p>Loading...</p>}
          {listError && <p style={{ color: 'crimson' }}>{listError}</p>}
          {!listLoading && !listError && food.length === 0 && <p>No food found.</p>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginTop: 8 }}>
            {food.map((gc) => (
              <div
                key={gc.id}
                style={{ padding: 12, border: '1px solid #eee', borderRadius: 8, display: 'flex', gap: 12, alignItems: 'center' }}
              >
                {console.log(gc,'dhjs')}
                {gc.imagePath ? (
                  <img src={gc.imagePath.path} alt={gc.name} style={{ width: 72, height: 48, objectFit: 'cover', borderRadius: 4 }} />
                ) : (
                  <div style={{ width: 72, height: 48, background: '#f3f3f3', borderRadius: 4 }} />
                )}
                <div>
                  <div style={{ fontWeight: 600 }}>{gc.name}</div>
                  <div style={{ fontSize: 12, color: '#666' }}>{new Date(gc.createdAt).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

const inputStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  fontSize: '16px',
}
