import { NextResponse } from 'next/server'

const KEY = process.env.REBRICKABLE_API_KEY

const LEGO_SET_SEARCHES: Record<string, string> = {
  '🌸 Flowers': 'flower',
  '🏡 Cozy Houses': 'house',
  '🦄 Fantasy': 'unicorn',
  '🌿 Nature': 'garden',
  '🐾 Animals': 'animal',
  '🌈 Rainbow': 'rainbow',
  '🍰 Cute Food': 'cake',
  '☕ Cozy Places': 'cafe',
  '🧸 Friends': 'friends',
  '🌙 Magic': 'magic',
}

async function fetchSets(search: string) {
  try {
    const res = await fetch(
      `https://rebrickable.com/api/v3/lego/sets/?key=${KEY}&search=${encodeURIComponent(search)}&page_size=6`,
      {
        headers: { Accept: 'application/json' },
        next: { revalidate: 86400 },
      }
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.results
      .filter((set: any) => set.set_img_url)
      .map((set: any) => ({
        set_num: set.set_num,
        name: set.name,
        image: set.set_img_url,
        year: set.year,
        parts: set.num_parts,
      }))
  } catch {
    return []
  }
}

export async function GET() {
  const result: Record<string, any[]> = {}
  for (const [group, search] of Object.entries(LEGO_SET_SEARCHES)) {
    result[group] = await fetchSets(search)
  }
  return NextResponse.json(result)
}