<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Star {
  x: number
  y: number
  size: number
  delay: number
  duration: number
}

interface ShootingStar {
  x: number
  y: number
  length: number
  delay: number
  duration: number
}

const stars = ref<Star[]>([])
const shootingStars = ref<ShootingStar[]>([])

function generateStars() {
  const starCount = 150
  for (let i = 0; i < starCount; i++) {
    stars.value.push({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      delay: Math.random() * 4,
      duration: Math.random() * 2 + 1.5
    })
  }
}

function generateShootingStars() {
  const count = 8
  for (let i = 0; i < count; i++) {
    shootingStars.value.push({
      x: Math.random() * 120 - 10,
      y: Math.random() * 50 - 60,
      length: Math.random() * 60 + 40,
      delay: Math.random() * 12,
      duration: Math.random() * 1.5 + 1.5
    })
  }
}

onMounted(() => {
  generateStars()
  generateShootingStars()
})
</script>

<template>
  <div class="stars-container">
    <!-- 静态星星 -->
    <div
      v-for="(star, index) in stars"
      :key="'star-' + index"
      class="star"
      :style="{
        left: star.x + '%',
        top: star.y + '%',
        width: star.size + 'px',
        height: star.size + 'px',
        animationDelay: star.delay + 's',
        animationDuration: star.duration + 's'
      }"
    />
    <!-- 流星 -->
    <div
      v-for="(star, index) in shootingStars"
      :key="'shooting-' + index"
      class="shooting-star"
      :style="{
        left: star.x + '%',
        top: star.y + '%',
        width: star.length + 'px',
        animationDelay: star.delay + 's',
        animationDuration: star.duration + 's'
      }"
    />
    <!-- 雾气层 -->
    <div class="mist mist-1" />
    <div class="mist mist-2" />
    <div class="mist mist-3" />
  </div>
</template>

<style scoped>
.stars-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.star {
  position: absolute;
  background: var(--gold-light);
  border-radius: 50%;
  animation: twinkle 3s infinite ease-in-out;
}

.shooting-star {
  position: absolute;
  background: linear-gradient(
    90deg,
    rgba(244, 228, 188, 0) 0%,
    rgba(244, 228, 188, 0.8) 50%,
    rgba(255, 255, 255, 1) 100%
  );
  height: 1.5px;
  border-radius: 1px;
  opacity: 0;
  transform: rotate(45deg);
  animation: shootingStar 3s linear infinite;
}

@keyframes shootingStar {
  0% {
    opacity: 0;
    transform: translateX(0) translateY(0) rotate(45deg);
    width: 40px;
  }
  8% {
    opacity: 1;
  }
  15% {
    opacity: 0.8;
  }
  100% {
    opacity: 0;
    transform: translateX(200px) translateY(500px) rotate(45deg);
    width: 100px;
  }
}

.mist {
  position: absolute;
  bottom: -20%;
  left: -50%;
  width: 200%;
  height: 50%;
  background: linear-gradient(
    to top,
    rgba(26, 11, 46, 0.5) 0%,
    rgba(45, 27, 78, 0.3) 40%,
    transparent 100%
  );
  filter: blur(40px);
  animation: mistFloat 12s ease-in-out infinite;
}

.mist-2 {
  animation-delay: -6s;
  opacity: 0.6;
}

.mist-3 {
  animation-delay: -3s;
  left: -30%;
  width: 160%;
  height: 40%;
  opacity: 0.4;
}

@keyframes mistFloat {
  0%, 100% {
    transform: translateX(0) translateY(0);
  }
  33% {
    transform: translateX(5%) translateY(-5%);
  }
  66% {
    transform: translateX(-3%) translateY(3%);
  }
}
</style>
