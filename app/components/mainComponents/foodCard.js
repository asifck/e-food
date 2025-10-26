'use client'

import { useState } from 'react'
import { Eye } from 'lucide-react'
import Modal from '../Ui/Modal'
import Form from '../mainComponents/form'
import Select from '../Ui/Select'
import QuantityCounter from '../Ui/quantyCounter'

export default function FoodCard({ food }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border p-4 flex flex-col items-center relative">
      <div
        className="absolute right-2 top-2 bg-white w-[40px] h-[40px] rounded-full flex items-center justify-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <Eye className="text-pink-600" />
      </div>

      <h3 className="mt-2 text-lg px-3 rounded-2xl font-semibold bg-pink-600 absolute left-[18px] top-1/5 transform -translate-y-1/2">
        {food.name}
      </h3>

      {food.imagePath ? (
        <img src={food.imagePath.path} alt={food.name} className="w-full h-auto" />
      ) : (
        <div className="bg-pink-700 w-[300px] h-[200px]" />
      )}

      <Form
        formStyle="flex"
        action="add to cart"
        food={food}
        formStructure={{
          select: <Select food={food} />,
          quantity: <QuantityCounter />,
        }}
      />

      {/* Modal */}
      {open && (
        <Modal food={food} onClose={() => setOpen(false)} />
      )}
    </div>
  )
}
