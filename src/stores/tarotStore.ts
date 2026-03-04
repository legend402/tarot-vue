import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TarotCard, SelectedCard, PageName } from '../types/tarot'
import { tarotCards } from '../data/tarotCards'
import { shuffleArray } from '../utils/reading'

export const useTarotStore = defineStore('tarot', () => {
  const currentPage = ref<PageName>('welcome')
  const shuffledDeck = ref<TarotCard[]>([])
  const selectedCards = ref<SelectedCard[]>([])
  const isShuffling = ref(false)

  const canConfirm = computed(() => selectedCards.value.length === 3)

  function shuffleDeck() {
    isShuffling.value = true
    shuffledDeck.value = shuffleArray(tarotCards)
    setTimeout(() => {
      isShuffling.value = false
    }, 1500)
  }

  function selectCard(card: TarotCard) {
    const existingIndex = selectedCards.value.findIndex(
      c => c.number === card.number && c.name === card.name
    )

    if (existingIndex !== -1) {
      selectedCards.value.splice(existingIndex, 1)
      return false
    } else if (selectedCards.value.length < 3) {
      const positions: ('past' | 'present' | 'future')[] = ['past', 'present', 'future']
      const position = positions[selectedCards.value.length] as 'past' | 'present' | 'future'
      const newCard: SelectedCard = {
        ...card,
        position
      }
      selectedCards.value.push(newCard)
      return true
    }
    return false
  }

  function isCardSelected(card: TarotCard): boolean {
    return selectedCards.value.some(
      c => c.number === card.number && c.name === card.name
    )
  }

  function getCardPosition(card: TarotCard): number {
    return shuffledDeck.value.indexOf(card)
  }

  function goToPage(page: PageName) {
    currentPage.value = page
  }

  function resetGame() {
    selectedCards.value = []
    shuffledDeck.value = []
    currentPage.value = 'welcome'
  }

  return {
    currentPage,
    shuffledDeck,
    selectedCards,
    isShuffling,
    canConfirm,
    shuffleDeck,
    selectCard,
    isCardSelected,
    getCardPosition,
    goToPage,
    resetGame
  }
})
