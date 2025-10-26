import React from 'react'
import { X as Close  } from 'lucide-react'

function Modal({ food, onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <Close className="absolute top-4 right-4 text-white cursor-pointer" onClick={onClose} />
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mt-5">
            {food.imagePath ? (
                <img src={food.imagePath.path} alt={food.name} className="w-full h-auto mb-4" />
            ) : (
                <div className="bg-pink-700 w-full h-[200px] mb-4" />
            )}
        <p className="text-gray-700 mb-4"><b>Description :</b>{food.description}</p>
        <p className="text-gray-700 mb-4"><b>Recipie :</b>{food.info}</p>
        <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-black">Price: ₹{food.price?.portions?.full || 'N/A'}</span>
            {/* <button className="bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors">
                Add to Cart
            </button> */}
        </div>
    </div>
    </div>
  )
}

export default Modal