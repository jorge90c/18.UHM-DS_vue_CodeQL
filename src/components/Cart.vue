<template>
  <div id="cartPanel" class="card shadow-sm border-0 cart-panel">
    <div class="card-header bg-primary text-white d-flex justify-content-between align-items-center">
      <span class="h6 mb-0"><i class="bi bi-cart-check me-2"></i>Carrito de la compra</span>
      <button id="btnCloseCart" class="btn btn-sm btn-outline-light border-0" type="button" @click="$emit('close')" title="Cerrar Carrito">
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
    
    <div class="card-body cart-body">
      <div v-if="state.cart.length === 0" class="text-center text-muted small py-4">
        <i class="bi bi-cart-x fs-2 d-block mb-2"></i>
        Tu carrito está vacío. Añade libros desde el catálogo.
      </div>
      
      <div id="cartItemsContainer" class="small">
        <div v-for="item in state.cart" :key="item.product.id" class="cart-item">
          <div class="d-flex align-items-center">
            <img :src="item.product.image" :alt="item.product.title" class="cart-item-img me-2" />
            <div class="flex-grow-1">
              <p class="cart-item-title mb-0">{{ item.product.title }}</p>
              <p class="cart-item-code mb-0">{{ item.product.id }}</p>
              <p class="cart-item-qty mb-0">
                <button class="btn btn-xs btn-outline-secondary py-0 px-1" @click="removeFromCart(item.product)">-</button>
                <span class="mx-2">{{ item.quantity }}</span>
                <button class="btn btn-xs btn-outline-secondary py-0 px-1" @click="addToCart(item.product)" :disabled="item.product.stock === 0">+</button>
                x {{ formatCurrency(item.product.price) }}
              </p>
            </div>
            <div class="text-end ps-2">
              <p class="fw-bold text-primary mb-1">{{ formatCurrency(item.product.price * item.quantity) }}</p>
              <button class="btn btn-xs btn-outline-danger" @click="removeFromCart(item.product)">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="card-footer bg-white pt-3">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <span class="text-muted">Total a pagar:</span>
        <span id="cartTotal" class="h5 mb-0 text-primary fw-normal">
          {{ formatCurrency(cartTotal) }}
        </span>
      </div>
      
      <button 
        id="btnCheckout" 
        class="btn btn-success w-100" 
        type="button" 
        @click="handleCheckout"
        :disabled="state.cart.length === 0"
      >
        Realizar Pedido
      </button>
      
      <div 
        v-if="state.orderPlaced" 
        id="checkoutMessage" 
        class="alert alert-success py-1 px-2 mt-2 small"
      >
        ¡Pedido realizado correctamente! Gracias por tu compra.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStore } from '../composables/useStore';

defineEmits(['close']);

const { state, cartTotal, addToCart, removeFromCart, checkout } = useStore();

function handleCheckout() {
  checkout();
}

function formatCurrency(value: number): string {
  return value.toLocaleString('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  });
}
</script>

<style scoped>
.cart-panel {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.cart-body {
  max-height: 450px;
  overflow-y: auto;
}

.cart-item {
  border-bottom: 1px dashed #dee2e6;
  padding: 0.5rem 0;
}

.cart-item:last-child {
  border-bottom: none;
}

.cart-item-title {
  font-size: 0.9rem;
  font-weight: 500;
}

.cart-item-code {
  font-size: 0.75rem;
  color: #6c757d;
}

.cart-item-img {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 0.35rem;
}

.cart-item-qty {
  font-size: 0.85rem;
}

.btn-xs {
  font-size: 0.7rem;
  padding: 0.1rem 0.3rem;
}
</style>