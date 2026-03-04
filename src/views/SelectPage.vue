<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTarotStore } from '../stores/tarotStore'
import type { TarotCard as TarotCardType } from '../types/tarot'
import TarotCard from '../components/TarotCard.vue'

const router = useRouter()
const store = useTarotStore()

const displayCards = computed(() => store.shuffledDeck.slice(0, 22))

function handleCardClick(card: TarotCardType) {
  store.selectCard(card)
}

function isSelected(card: TarotCardType): boolean {
  return store.selectedCards.some(c => c.number === card.number && c.name === card.name)
}

function confirmSelection() {
  router.push('/result')
}
</script>

<template>
  <div class="page-container select-page">
    <div class="select-content">
      <h2 class="select-title">选择你的牌</h2>
      <p class="select-instruction">请凭直觉选择三张牌</p>
      
      <div class="cards-grid">
        <TarotCard
          v-for="card in displayCards"
          :key="card.number + card.name"
          :card="card"
          :selected="isSelected(card)"
          :flipped="isSelected(card)"
          size="small"
          @click="handleCardClick(card)"
        />
      </div>
      
      <div class="bottom-bar">
        <p class="selected-count">已选择: {{ store.selectedCards.length }} / 3</p>
        <button 
          class="btn-primary confirm-btn"
          :class="{ active: store.canConfirm }"
          :disabled="!store.canConfirm"
          @click="confirmSelection"
        >
          查看结果
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.select-page {
  background: radial-gradient(circle at 50% 30%, var(--purple-medium) 0%, transparent 70%);
  justify-content: flex-start;
  padding-top: 25px;
  min-height: 100vh;
}

.select-content {
  text-align: center;
  z-index: 10;
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 100px);
}

.select-title {
  font-family: 'Cinzel', serif;
  font-size: 2.2rem;
  color: var(--gold);
  margin-bottom: 10px;
  letter-spacing: 0.2em;
  flex-shrink: 0;
  animation: fadeInUp 0.6s ease-out;
}

.select-instruction {
  font-size: 1.05rem;
  color: var(--gold-light);
  margin-bottom: 20px;
  opacity: 0.9;
  flex-shrink: 0;
  animation: fadeInUp 0.6s ease-out 0.1s backwards;
}

.cards-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin: 15px auto;
  padding: 10px 0;
  flex: 1;
}

.bottom-bar {
  flex-shrink: 0;
  padding: 15px 0;
  margin: -16px;
  background: linear-gradient(to top, rgba(10, 6, 18, 0.9), transparent);
}

.selected-count {
  font-size: 1.2rem;
  color: var(--gold-light);
  margin-bottom: 12px;
  animation: fadeInUp 0.6s ease-out 0.3s backwards;
}

.confirm-btn {
  animation: fadeInUp 0.6s ease-out 0.4s backwards;
}

@media (max-width: 768px) {
  .select-title {
    font-size: 1.6rem;
  }
  
  .select-instruction {
    font-size: 0.9rem;
  }
  
  .cards-grid {
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .select-title {
    font-size: 1.4rem;
  }
  
  .cards-grid {
    gap: 8px;
  }
}
</style>
