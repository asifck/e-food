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
    alert('cart API called')
    if (req.method === 'POST') {
      const { id } = req.query || {}
      if (id) {
        const numericId = Number(id)
        if (Number.isNaN(numericId)) return res.status(400).json({ error: 'Invalid id' })
        const item = await prisma.giftcard.findUnique({ where: { id: numericId } })
        if (!item) return res.status(404).json({ error: 'Not found' })
        return res.status(200).json({ data: item })
      }

      const items = await prisma.giftcard.findMany({ orderBy: { createdAt: 'desc' } })
      return res.status(200).json({ data: items })
    }

    if (req.method === 'POST') {
      const { name, image } = req.body || {}
      if (!name || typeof name !== 'string') return res.status(400).json({ error: 'Invalid name' })

      let savedPath = null
      if (image && image.data) {
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
        if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

        const fileName = `${Date.now()}-${image.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`
        const filePath = path.join(uploadsDir, fileName)

        const buffer = Buffer.from(image.data, 'base64')
        fs.writeFileSync(filePath, buffer)

        savedPath = `/uploads/${fileName}`
      }

      // Persist giftcard to the DB
      const created = await prisma.giftcard.create({
        data: { name, imagePath: savedPath },
      })

      return res.status(201).json({ message: 'Giftcard created', data: created })
    }

    return res.status(405).json({ error: 'Method not allowed' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}
