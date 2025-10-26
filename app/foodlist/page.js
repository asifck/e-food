import React from 'react'
import { PrismaClient } from '@prisma/client'
import FoodCard from '../components/mainComponents/foodCard'

const prisma = global.prisma || new PrismaClient()
if (process.env.NODE_ENV !== 'production') global.prisma = prisma

export default async function Page() {
  const foods = await prisma.foods.findMany({ orderBy: { createdAt: 'desc' } })

  return (
    <div className="container mx-auto p-4">
      {foods.length === 0 && <p>No foods available.</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  )
}
