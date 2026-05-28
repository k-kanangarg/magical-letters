import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

export interface Letter {
  id: string
  message: string
  sender_name: string
  recipient_name: string
  theme: 'mixed' | 'minecraft' | 'lego' | 'glitter'
  stickers: Sticker[]
  created_at: string
}

export interface Sticker {
  emoji: string
  src?: string
  name?: string
  legoColor?: string
  type?: 'minecraft' | 'lego' | 'glitter' | 'emoji'
  noBg?: boolean
  x: number
  y: number
  rotation: number
  size?: number

}