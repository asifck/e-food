import fs from 'fs'
import path from 'path'
import { PrismaClient } from '@prisma/client'

const prisma = global.prisma || new PrismaClient()
if (process.env.NODE_ENV !== 'production') global.prisma = prisma

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const { id } = req.query || {}
      if (id) {
        const numericId = Number(id)
        if (Number.isNaN(numericId)) return res.status(400).json({ error: 'Invalid id' })
        const item = await prisma.foods.findUnique({ where: { id: numericId } })
        if (!item) return res.status(404).json({ error: 'Not found' })
        return res.status(200).json({ data: item })
      }

      const items = await prisma.foods.findMany({ orderBy: { createdAt: 'desc' } })
      return res.status(200).json({ data: items })
    }

    if (req.method === 'POST') {
      console.log('Received POST request:', req.body)
      const { name, description, imagePath, info, price } = req.body || {}
      
      if (!name || typeof name !== 'string') {
        return res.status(400).json({ error: 'Invalid name' })
      }

      // Handle imagePath as JSON
      let imagePathJson = null
      if (imagePath && imagePath.data) {
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
        if (!fs.existsSync(uploadsDir)) {
          fs.mkdirSync(uploadsDir, { recursive: true })
        }

        const fileName = `${Date.now()}-${imagePath.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`
        const filePath = path.join(uploadsDir, fileName)

        const buffer = Buffer.from(imagePath.data, 'base64')
        fs.writeFileSync(filePath, buffer)

        // Create JSON object for imagePath matching your frontend structure
        imagePathJson = {
          path: `/uploads/${fileName}`,
          name: imagePath.name,
          type: imagePath.type,
          // You can include the data if needed, but it's usually better to store just the reference
        }
      }

      // Handle price as JSON - preserve the exact structure from frontend
      let priceJson = null
      if (price && typeof price === 'object') {
        priceJson = {
          options: price.options || {},
          portions: price.portions || {}
        }
      }

      // Create food item with JSON fields
      const created = await prisma.foods.create({
        data: { 
          name, 
          description, 
          categoryId: Number(req.body.categoryId) || 1, 
          imagePath: imagePathJson, 
          info, 
          price: priceJson // JSON object with options and portions
        },
      })
      
      console.log('Created food item:', created)
      return res.status(201).json({ message: 'Food item created', data: created })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}