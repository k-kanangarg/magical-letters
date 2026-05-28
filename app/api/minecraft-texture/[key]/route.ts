import { NextRequest, NextResponse } from 'next/server'
import path from 'path'
import fs from 'fs'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params  // Await the params Promise

    // Get texture path from minecraft-textures package
    const texturePath = path.join(
      process.cwd(),
      'node_modules',
      'minecraft-textures',
      'dist',
      'textures',
      'item',
      `${key}.png`
    )

    // Try item folder first, then block folder
    const blockPath = path.join(
      process.cwd(),
      'node_modules',
      'minecraft-textures',
      'dist',
      'textures',
      'block',
      `${key}.png`
    )

    let finalPath = texturePath
    if (!fs.existsSync(texturePath) && fs.existsSync(blockPath)) {
      finalPath = blockPath
    }

    if (!fs.existsSync(finalPath)) {
      return new NextResponse('Not found', { status: 404 })
    }

    const imageBuffer = fs.readFileSync(finalPath)
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000',
      },
    })
  } catch (error) {
    return new NextResponse('Error', { status: 500 })
  }
}