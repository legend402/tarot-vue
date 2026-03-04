<script setup lang="ts">
</script>

<template>
  <div class="mystic-symbol">
    <div class="ring ring-1"></div>
    <div class="ring ring-2"></div>
    <div class="ring ring-3"></div>
    <div class="glow-center"></div>
  </div>
</template>

<style scoped>
.mystic-symbol {
  position: absolute;
  width: 400px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: mysticRotate 30s linear infinite;
  pointer-events: none;
}

.ring {
  position: absolute;
  border: 2px solid var(--gold);
  border-radius: 50%;
  opacity: 0.25;
  animation: breathe 4s ease-in-out infinite;
}

.ring-1 {
  width: 100%;
  height: 100%;
}

.ring-2 {
  width: 75%;
  height: 75%;
  border-width: 1.5px;
  animation-delay: -1s;
}

.ring-3 {
  width: 50%;
  height: 50%;
  border-width: 2px;
  animation-delay: -2s;
}

.glow-center {
  width: 30%;
  height: 30%;
  background: radial-gradient(circle, var(--gold-light) 0%, transparent 70%);
  border-radius: 50%;
  opacity: 0.4;
  animation: pulseGlow 3s ease-in-out infinite;
}

@media (max-width: 768px) {
  .mystic-symbol {
    width: 300px;
    height: 300px;
  }
}

@media (max-width: 480px) {
  .mystic-symbol {
    width: 250px;
    height: 250px;
  }
}
</style>
