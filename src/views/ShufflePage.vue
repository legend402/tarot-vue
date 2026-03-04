<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTarotStore } from '../stores/tarotStore'

const router = useRouter()
const store = useTarotStore()

const isShuffling = ref(false)
const shufflePhase = ref(0)

interface CardPos {
  x: number
  y: number
  rotate: number
  scale: number
  opacity: number
}

const cards = ref<CardPos[]>([])
const initialPositions = ref<CardPos[]>([])

function initCards() {
  cards.value = []
  initialPositions.value = []
  for (let i = 0; i < 5; i++) {
    const pos = {
      x: i * 30,
      y: i * 5,
      rotate: (i - 2) * 10,
      scale: 1,
      opacity: 1
    }
    cards.value.push(pos)
    initialPositions.value.push(pos)
  }
}

function getCardStyle(index: number) {
  const card = cards.value[index]
  if (!card) return {}
  return {
    transform: `translate(${card.x}px, ${card.y}px) rotate(${card.rotate}deg) scale(${card.scale})`,
    zIndex: index,
    opacity: card.opacity
  }
}

function shuffle() {
  if (isShuffling.value) return
  
  isShuffling.value = true
  shufflePhase.value = 1
  
  // 形成圆环
  setTimeout(() => {
    const centerX = initialPositions.value[2]!.x + 90 // 中心位置（第三张牌的中心）
    const centerY = initialPositions.value[2]!.y + 135
    const radius = 120 // 圆环半径
    
    cards.value = cards.value.map((_, i) => {
      const angle = (i / cards.value.length) * Math.PI * 2 // 每张牌在圆环上的角度
      return {
        x: centerX + Math.sin(angle) * radius - 90,
        y: centerY + Math.cos(angle) * radius - 135,
        rotate: angle * (180 / Math.PI) * 2, // 旋转角度
        scale: 0.8,
        opacity: 1
      }
    })
    shufflePhase.value = 2
  }, 300)
  
  // 高速旋转 - 3秒内完成多次旋转
  let rotationAngle = 0
  const rotateInterval = setInterval(() => {
    rotationAngle += 45 // 每次旋转45度
    const centerX = initialPositions.value[2]!.x + 90
    const centerY = initialPositions.value[2]!.y + 135
    const radius = 120
    
    cards.value = cards.value.map((_, i) => {
      const baseAngle = (i / cards.value.length) * Math.PI * 2
      const currentAngle = baseAngle + (rotationAngle * Math.PI / 180)
      return {
        x: centerX + Math.sin(currentAngle) * radius - 90,
        y: centerY + Math.cos(currentAngle) * radius - 135,
        rotate: currentAngle * (180 / Math.PI) * 2,
        scale: 0.8,
        opacity: 1
      }
    })
  }, 50) // 每50ms更新一次，形成流畅动画
  
  // 3秒后停止旋转并回归原位
  setTimeout(() => {
    clearInterval(rotateInterval)
    shufflePhase.value = 3
    
    // 回归原位
    setTimeout(() => {
      cards.value = cards.value.map((card, i) => {
        const initial = initialPositions.value[i]!
        return {
          x: initial.x,
          y: initial.y,
          rotate: initial.rotate,
          scale: 1,
          opacity: 1
        }
      })
      store.shuffleDeck()
    }, 500)
    
    // 跳转到选择页
    setTimeout(() => {
      isShuffling.value = false
      router.push('/select')
    }, 1200)
  }, 3000)
}

onMounted(() => {
  initCards()
})
</script>

<template>
  <div class="page-container shuffle-page">
    <div class="shuffle-content">
      <h2 class="shuffle-title">洗 牌</h2>
      
      <div class="cards-fan">
        <div
          v-for="(_, index) in cards"
          :key="index"
          class="shuffle-card"
          :class="{ shuffling: isShuffling }"
          :style="getCardStyle(index)"
        >
          <div class="card-back">
            <span class="symbol">☽</span>
          </div>
        </div>
      </div>
      
      <button 
        class="btn-primary shuffle-btn"
        :disabled="isShuffling"
        @click="shuffle"
      >
        {{ isShuffling ? '洗牌中...' : '开始洗牌' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.shuffle-page {
  background: radial-gradient(circle at 50% 50%, var(--blue-mystic) 0%, transparent 70%);
}

.shuffle-content {
  text-align: center;
  z-index: 10;
}

.shuffle-title {
  font-family: 'Cinzel', serif;
  font-size: 2.5rem;
  color: var(--gold);
  margin-bottom: 40px;
  letter-spacing: 0.2em;
  animation: fadeInUp 0.8s ease-out;
}

.cards-fan {
  position: relative;
  width: 280px;
  height: 400px;
  margin: 40px auto;
}

.shuffle-card {
  position: absolute;
  width: 180px;
  height: 270px;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center center;
}

.shuffle-card.shuffling {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.shuffle-card .card-back {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--purple-deep) 0%, var(--purple-light) 100%);
  border: 3px solid var(--gold);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), inset 0 0 30px rgba(212, 175, 55, 0.1);
  transition: box-shadow 0.3s ease;
}

.shuffle-card:hover .card-back {
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.6), inset 0 0 40px rgba(212, 175, 55, 0.15);
}

.shuffle-card .symbol {
  font-size: 4rem;
  color: var(--gold);
  opacity: 0.6;
  animation: symbolPulse 3s ease-in-out infinite;
}

@keyframes symbolPulse {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
}

.shuffle-btn {
  animation: fadeInUp 0.8s ease-out 0.5s backwards;
}

@media (max-width: 768px) {
  .shuffle-title {
    font-size: 1.8rem;
  }
  
  .cards-fan {
    width: 220px;
    height: 340px;
  }
  
  .shuffle-card {
    width: 150px;
    height: 225px;
  }
  
  .shuffle-card .symbol {
    font-size: 3rem;
  }
}
</style>
