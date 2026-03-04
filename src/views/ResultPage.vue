<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTarotStore } from '../stores/tarotStore'
import { generateOverallReading, generateDetailedReading, generateGuidance } from '../utils/reading'
import ReadingSection from '../components/ReadingSection.vue'

const router = useRouter()
const store = useTarotStore()

const cards = computed(() => store.selectedCards)
const positions = ['过去', '现在', '未来']

const overallReading = computed(() => generateOverallReading(cards.value))
const detailedReading = computed(() => generateDetailedReading(cards.value))
const guidance = computed(() => generateGuidance())

function restart() {
  store.resetGame()
  router.push('/')
}

onMounted(() => {
  if (cards.value.length === 0) {
    router.push('/')
  }
})
</script>

<template>
  <div class="page-container result-page">
    <div class="result-content">
      <h2 class="result-title">你的塔罗牌解读</h2>
      
      <div class="cards-display">
        <div
          v-for="(card, index) in cards"
          :key="index"
          class="result-card"
          :style="{ animationDelay: (index * 0.2) + 's' }"
        >
          <div class="position-label">{{ positions[index] }}</div>
          <div class="card-display">
            <div class="card-number">{{ card.number }}</div>
            <div class="card-name">{{ card.name }}</div>
          </div>
        </div>
      </div>
      
      <div class="reading-container">
        <ReadingSection 
          title="整体解读" 
          :content="overallReading"
          :delay="0.8"
        />
        <ReadingSection 
          title="详细牌义" 
          :content="detailedReading"
          :delay="1.0"
        />
        <ReadingSection 
          title="指引与建议" 
          :content="guidance"
          :delay="1.2"
        />
      </div>
      
      <button 
        class="btn-primary restart-btn"
        @click="restart"
      >
        重新占卜
      </button>
    </div>
  </div>
</template>

<style scoped>
.result-page {
  background: radial-gradient(circle at 50% 30%, var(--blue-mystic) 0%, transparent 70%);
  justify-content: flex-start;
  padding-top: 25px;
  padding-bottom: 80px;
  min-height: 100vh;
}

.result-content {
  text-align: center;
  z-index: 10;
  width: 100%;
  max-width: 900px;
}

.result-title {
  font-family: 'Cinzel', serif;
  font-size: 2rem;
  color: var(--gold);
  margin-bottom: 30px;
  letter-spacing: 0.2em;
  animation: fadeInUp 0.6s ease-out;
}

.cards-display {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 35px;
  flex-wrap: wrap;
}

.result-card {
  width: 160px;
  animation: cardReveal 0.8s ease-out backwards;
}

.position-label {
  font-size: 1rem;
  color: var(--gold-light);
  margin-bottom: 10px;
  opacity: 0.9;
  letter-spacing: 0.1em;
}

.card-display {
  width: 150px;
  height: 225px;
  background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 100%);
  border: 3px solid var(--gold);
  border-radius: 15px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--black-soft);
}

.card-number {
  font-family: 'Cinzel', serif;
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.card-name {
  font-family: 'Cinzel', serif;
  font-size: 1rem;
  font-weight: 600;
  text-align: center;
  padding: 0 15px;
}

.reading-container {
  background: rgba(26, 11, 46, 0.85);
  border: 2px solid var(--gold);
  border-radius: 20px;
  padding: 30px 25px;
  margin-bottom: 25px;
  backdrop-filter: blur(10px);
  text-align: left;
  animation: fadeInUp 0.8s ease-out 0.8s backwards;
}

.restart-btn {
  animation: fadeInUp 0.6s ease-out 1.4s backwards;
}

@media (max-width: 768px) {
  .result-title {
    font-size: 1.6rem;
    margin-bottom: 20px;
  }
  
  .result-card {
    width: 130px;
  }
  
  .card-display {
    width: 120px;
    height: 180px;
  }
  
  .card-number {
    font-size: 1.8rem;
  }
  
  .card-name {
    font-size: 0.85rem;
  }
  
  .reading-container {
    padding: 20px 15px;
  }
}

@media (max-width: 480px) {
  .cards-display {
    gap: 15px;
  }
  
  .result-card {
    width: 110px;
  }
  
  .card-display {
    width: 100px;
    height: 150px;
  }
  
  .card-number {
    font-size: 1.5rem;
  }
  
  .card-name {
    font-size: 0.75rem;
  }
}
</style>
