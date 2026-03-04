export interface TarotCard {
  number: string
  name: string
  meaning: string
}

export interface SelectedCard extends TarotCard {
  position: 'past' | 'present' | 'future'
}

export type PageName = 'welcome' | 'shuffle' | 'select' | 'result'

export interface CardPosition {
  x: number
  y: number
  rotate: number
}
