<template>
  <div>
    <div v-for="category in state.categories" :key="category.id" class="mb-3 border-bottom pb-2">
      <div
        class="category-header"
        @click="toggleCategory(category.id)"
        role="button"
        :aria-expanded="openCategories.has(category.id)"
      >
        <span class="category-title">
          {{ category.name }}
          <span class="badge bg-light text-muted ms-1 border fw-normal" style="font-size:0.7rem;">{{ category.products.length }}</span>
        </span>
        <i class="bi text-muted" :class="openCategories.has(category.id) ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
      </div>

      <transition name="collapse">
        <div v-show="openCategories.has(category.id)" class="products-wrapper">
          <div v-if="category.products.length === 0" class="text-muted small px-3 py-2">
            No hay productos en esta categoría.
          </div>
          <ProductCard
            v-for="product in category.products"
            :key="product.id"
            :product="product"
          />
        </div>
      </transition>
    </div>

    <div v-if="state.categories.length === 0" class="text-center text-muted py-5">
      <i class="bi bi-inboxes fs-1 d-block mb-3 opacity-25"></i>
      <p>Esperando datos del catálogo...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useStore } from '../composables/useStore';
import ProductCard from './ProductCard.vue';

const { state } = useStore();
const openCategories = ref<Set<string>>(new Set());

function expandAll() {
  state.categories.forEach(cat => {
    openCategories.value.add(cat.id);
  });
}

onMounted(() => {
  expandAll();
});

watch(() => state.categories.length, () => {
  expandAll();
});

function toggleCategory(id: string) {
  const next = new Set(openCategories.value);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  openCategories.value = next;
}
</script>

<style scoped>
.category-header {
  cursor: pointer;
  padding: 0.5rem 0.75rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  user-select: none;
  transition: opacity 0.2s ease;
}

.category-header:hover {
  opacity: 0.7;
}

.category-title {
  font-size: 1.1rem;
  color: #4a5568;
}

.products-wrapper {
  padding: 0.5rem 0;
}

.collapse-enter-active,
.collapse-leave-active {
  transition: max-height 0.4s ease-in-out, opacity 0.3s ease;
  overflow: hidden;
  max-height: 5000px;
}
.collapse-enter-from,
.collapse-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>