<script setup lang="ts">
import { useRouter } from 'vue-router'
import MysticSymbol from '../components/MysticSymbol.vue'

const router = useRouter()

function startReading() {
  router.push('/shuffle')
}
</script>

<template>
  <div class="page-container welcome-page">
    <MysticSymbol />
    
    <div class="content-wrapper">
      <h1 class="main-title">TAROT</h1>
      <p class="subtitle">探索命运的奥秘</p>
      <button 
        class="btn-primary start-btn"
        @click="startReading"
      >
        开始占卜
      </button>
    </div>
    
    <!-- 装饰性光效 -->
    <div class="light-orb orb-1" />
    <div class="light-orb orb-2" />
  </div>
</template>

<style scoped>
.welcome-page {
  background: radial-gradient(circle at 50% 50%, var(--purple-medium) 0%, transparent 70%);
}

.content-wrapper {
  text-align: center;
  z-index: 10;
  animation: fadeInUp 1s ease-out;
}

.main-title {
  font-family: 'Cinzel', serif;
  font-size: 4.5rem;
  font-weight: 700;
  color: var(--gold);
  animation: glow 3s ease-in-out infinite;
  letter-spacing: 0.3em;
  margin-bottom: 20px;
}

.subtitle {
  font-size: 1.2rem;
  color: var(--gold-light);
  letter-spacing: 0.25em;
  margin-bottom: 60px;
  opacity: 0.9;
  animation: fadeInUp 1s ease-out 0.3s backwards;
}

.start-btn {
  animation: fadeInUp 1s ease-out 0.6s backwards;
}

.light-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.orb-1 {
  width: 300px;
  height: 300px;
  top: 10%;
  right: 10%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%);
  animation: breathe 5s ease-in-out infinite;
}

.orb-2 {
  width: 250px;
  height: 250px;
  bottom: 15%;
  left: 10%;
  background: radial-gradient(circle, rgba(74, 44, 122, 0.2) 0%, transparent 70%);
  animation: breathe 6s ease-in-out infinite 1s;
}

@media (max-width: 768px) {
  .main-title {
    font-size: 2.8rem;
    letter-spacing: 0.2em;
  }
  
  .subtitle {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .main-title {
    font-size: 2.2rem;
  }
  
  .subtitle {
    font-size: 0.9rem;
    letter-spacing: 0.15em;
  }
}
</style>
