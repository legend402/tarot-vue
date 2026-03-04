<script setup lang="ts">
import { computed } from 'vue'
import type { TarotCard } from '../types/tarot'

interface Props {
  card: TarotCard
  selected?: boolean
  flipped?: boolean
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  flipped: false,
  size: 'medium'
})

const cardSize = computed(() => {
  switch (props.size) {
    case 'small':
      return { width: '90px', height: '135px', fontSize: '0.7rem' }
    case 'large':
      return { width: '180px', height: '270px', fontSize: '1.5rem' }
    default:
      return { width: '120px', height: '180px', fontSize: '0.9rem' }
  }
})
</script>

<template>
  <div
    class="tarot-card"
    :class="{ selected, flipped, small: size === 'small', large: size === 'large' }"
  >
    <div class="card-inner">
      <div class="card-back">
        <span class="symbol">☽</span>
      </div>
      <div class="card-front">
        <div class="card-number">{{ card.number }}</div>
        <div class="card-name">{{ card.name }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tarot-card {
  width: v-bind('cardSize.width');
  height: v-bind('cardSize.height');
  perspective: 1000px;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.tarot-card:hover:not(.flipped) {
  transform: translateY(-10px);
}

.tarot-card.selected {
  transform: scale(1.08);
}

.tarot-card.selected:hover {
  transform: scale(1.08) translateY(-10px);
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  transform-style: preserve-3d;
  -webkit-transform-style: preserve-3d;
}

.tarot-card.flipped .card-inner {
  transform: rotateY(180deg);
}

.card-back,
.card-front {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--gold);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
}

.card-back {
  background: linear-gradient(135deg, var(--purple-deep) 0%, var(--purple-light) 100%);
}

.symbol {
  font-size: 2.5rem;
  color: var(--gold);
  opacity: 0.6;
}

.large .symbol {
  font-size: 4rem;
}

.small .symbol {
  font-size: 1.8rem;
}

.card-front {
  background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 100%);
  transform: rotateY(180deg);
  color: var(--black-soft);
}

.card-number {
  font-family: 'Cinzel', serif;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.large .card-number {
  font-size: 2.5rem;
}

.small .card-number {
  font-size: 1.1rem;
}

.card-name {
  font-family: 'Cinzel', serif;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: center;
  padding: 0 8px;
  line-height: 1.3;
}

.large .card-name {
  font-size: 1.1rem;
}

.small .card-name {
  font-size: 0.65rem;
}
</style>
