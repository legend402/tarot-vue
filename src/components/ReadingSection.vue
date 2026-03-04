<script setup lang="ts">
interface Props {
  title: string
  content: string
  delay?: number
}

withDefaults(defineProps<Props>(), {
  delay: 0
})
</script>

<template>
  <div 
    class="reading-section"
    :style="{ animationDelay: delay + 's' }"
  >
    <h3 class="reading-title">{{ title }}</h3>
    <p class="reading-text" v-html="content" />
  </div>
</template>

<style scoped>
.reading-section {
  margin-bottom: 30px;
  animation: fadeInUp 0.8s ease-out backwards;
}

.reading-section:last-child {
  margin-bottom: 0;
}

.reading-title {
  font-family: 'Cinzel', serif;
  font-size: 1.4rem;
  color: var(--gold);
  margin-bottom: 15px;
  letter-spacing: 0.15em;
  position: relative;
  display: inline-block;
}

.reading-title::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
}

.reading-text {
  font-size: 1.05rem;
  line-height: 1.9;
  color: var(--white-soft);
  text-align: justify;
}

@media (max-width: 768px) {
  .reading-title {
    font-size: 1.2rem;
  }
  
  .reading-text {
    font-size: 0.95rem;
  }
}
</style>
