<template>
  <div class="product-row" :class="{ 'product-out-of-stock': product.stock === 0 }">
    <div
      class="product-thumbnail-wrapper"
      @mouseenter="onMouseEnter"
      @mouseleave="onMouseLeave"
    >
      <transition name="flip" mode="out-in">
        <img
          :key="currentImageIndex"
          :src="currentImage"
          :alt="product.title"
          class="product-thumbnail"
        />
      </transition>
      
      <div v-if="allImages.length > 1" class="dots-overlay">
        <span v-for="(_, i) in allImages" :key="i" :class="{ active: i === currentImageIndex }"></span>
      </div>
    </div>

    <div class="product-info">
      <p class="product-code mb-0">{{ product.id }}</p>
      <h3 class="product-title h6 mb-1 text-truncate">{{ product.title }}</h3>
      <div class="product-details">
         <span class="price-tag d-block">{{ formatCurrency(product.price) }}</span>
         <div class="d-flex align-items-center gap-2 mt-1">
            <span v-if="product.year" class="badge bg-light text-muted border py-1 fw-normal">{{ product.year }}</span>
            <span :class="['stock-badge', product.stock <= 2 && product.stock > 0 ? 'low-stock' : '']">
              {{ product.stock > 0 ? `${product.stock} en stock` : 'Agotado' }}
            </span>
         </div>
      </div>
    </div>

    <div class="product-actions">
      <button
        class="btn btn-primary btn-sm rounded-pill fw-normal shadow-sm px-3"
        :disabled="product.stock === 0"
        @click="handleAddToCart"
      >
        <i class="bi bi-cart-plus me-1"></i>Añadir
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue';
import type { Product } from '../types/store';
import { useStore } from '../composables/useStore';

const props = defineProps<{ product: Product }>();
const { addToCart } = useStore();

const currentImageIndex = ref(0);
let slideshowInterval: ReturnType<typeof setInterval> | null = null;
let hoverTimer: ReturnType<typeof setTimeout> | null = null;

const allImages = computed(() => {
  const extras = props.product.images ?? [];
  const list = [props.product.image, ...extras];
  return [...new Set(list)].filter(i => !!i);
});

const currentImage = computed(() => {
  return allImages.value[currentImageIndex.value % allImages.value.length] || props.product.image;
});

function onMouseEnter() {
  hoverTimer = setTimeout(() => {
    if (allImages.value.length > 1) {
      startSlideshow();
    }
  }, 400);
}

function onMouseLeave() {
  if (hoverTimer) clearTimeout(hoverTimer);
  stopSlideshow();
  currentImageIndex.value = 0;
}

function startSlideshow() {
  if (slideshowInterval) return;
  slideshowInterval = setInterval(() => {
    currentImageIndex.value = (currentImageIndex.value + 1) % allImages.value.length;
  }, 2500);
}

function stopSlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
  }
}

function handleAddToCart() {
  addToCart(props.product);
}

function formatCurrency(value: number): string {
  return value.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
}

onBeforeUnmount(() => {
  stopSlideshow();
  if (hoverTimer) clearTimeout(hoverTimer);
});
</script>

<style scoped>
.product-row {
  border-radius: 0.75rem;
  padding: 1rem;
  margin-bottom: 0.75rem;
  background: #ffffff;
  display: flex;
  gap: 1.25rem;
  align-items: center;
  border: 1px solid #f1f5f9;
  transition: box-shadow 0.3s ease;
}

.product-row:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}

.product-thumbnail-wrapper {
  position: relative;
  width: 90px;
  height: 90px;
  flex-shrink: 0;
  border-radius: 0.5rem;
  overflow: hidden;
  background: #f8fafc;
  perspective: 1000px;
}

.product-thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  display: block;
}

.product-thumbnail-wrapper:hover .product-thumbnail {
  transform: scale(1.4);
  box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.25);
  animation: rotateProduct 2.5s ease-in-out infinite alternate;
}

@keyframes rotateProduct {
  from { transform: scale(1.4) rotateY(0deg); }
  to { transform: scale(1.4) rotateY(180deg); }
}

.flip-enter-active,
.flip-leave-active {
  transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
}

.flip-leave-to {
  transform: scale(1.4) rotateY(180deg);
  opacity: 0;
}

.flip-enter-from {
  transform: scale(1.4) rotateY(-180deg);
  opacity: 0;
}

.dots-overlay {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 2.5px;
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: 2;
}

.product-thumbnail-wrapper:hover .dots-overlay {
  opacity: 1;
}

.dots-overlay span {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(0,0,0,0.2);
}

.dots-overlay span.active {
  background: #007bff;
}

.product-info {
  flex: 1;
  min-width: 0;
}

.product-code {
  font-size: 0.7rem;
  color: #94a3b8;
  letter-spacing: 0.5px;
  font-weight: 400;
}

.product-title {
  color: #2d3748;
  font-weight: 400;
  margin-top: 0;
}

.price-tag {
  color: #1a202c;
  font-weight: 400;
  font-size: 1.1rem;
}

.stock-badge {
  font-size: 0.75rem;
  color: #718096;
}

.low-stock {
  color: #e53e3e;
}

.product-out-of-stock {
  opacity: 0.8;
}

.product-out-of-stock .product-thumbnail {
  opacity: 0.4;
  filter: grayscale(1);
}

.product-out-of-stock .product-title {
  text-decoration: line-through;
  color: #a0aec0;
}

.product-actions {
  flex-shrink: 0;
}

@media (max-width: 576px) {
  .product-row { gap: 0.75rem; padding: 0.75rem; }
  .product-thumbnail-wrapper { width: 75px; height: 75px; }
}
</style>
