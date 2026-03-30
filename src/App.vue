<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CategoryList from './components/CategoryList.vue';
import Cart from './components/Cart.vue';
import AdminPanel from './components/AdminPanel.vue';
import { useStore } from './composables/useStore';
import productsData from './data/products.json';

const { cartItemCount, initCategories } = useStore();

const showCart = ref(true);
const showAdmin = ref(false);

onMounted(() => {
  initCategories(productsData.categories as any);
});

function toggleCart() {
  showCart.value = !showCart.value;
}
</script>

<template>
  <div id="app-container" class="bg-light min-vh-100">
    <header class="navbar navbar-expand-lg navbar-dark main-header shadow-sm">
      <div class="container-fluid px-4">
        <span class="navbar-brand fw-semibold">
          LIBRERIA - JORGE CACERES
        </span>
        <div class="ms-auto d-flex align-items-center gap-3">
          <button 
            id="btnToggleCart" 
            class="btn btn-outline-light btn-sm d-flex align-items-center gap-2" 
            type="button"
            @click="toggleCart"
          >
            <i class="bi bi-cart3 fs-5"></i>
            <span class="d-none d-sm-inline">Carrito</span>
            <span id="cartCountBadge" class="badge bg-warning text-dark ms-1">{{ cartItemCount }}</span>
          </button>
          <button 
            id="btnAdmin" 
            class="btn btn-warning btn-sm d-flex align-items-center gap-2" 
            type="button"
            @click="showAdmin = true"
          >
            <i class="bi bi-gear-fill fs-5"></i>
            <span class="d-none d-sm-inline">Administración</span>
          </button>
        </div>
      </div>
    </header>

    <main class="container-fluid py-4">
      <div class="row g-4">
        <section class="col-lg-8">
          <div class="card shadow-sm border-0">
            <div class="card-header bg-white border-0 d-flex align-items-center pt-3 px-4">
              <div>
                <h2 class="h5 mb-0">Catálogo de libros</h2>
                <small class="text-muted">Haz clic en el nombre del género para mostrar u ocultar sus libros.</small>
              </div>
            </div>
            <div class="card-body px-4 pb-4">
              <CategoryList />
            </div>
          </div>
        </section>

        <aside class="col-lg-4">
          <Cart v-if="showCart" @close="showCart = false" />
          <div v-else class="text-center py-5 bg-white rounded shadow-sm">
            <p class="text-muted mb-3">El carrito está oculto.</p>
            <button class="btn btn-primary btn-sm" @click="showCart = true">Mostrar carrito</button>
          </div>
        </aside>
      </div>
    </main>

    <AdminPanel v-if="showAdmin" @close="showAdmin = false" />
  </div>
</template>

<style scoped>
.main-header {
  background: linear-gradient(135deg, #182848, #4b6cb7);
}

#app-container {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

@media (max-width: 991px) {
  aside {
    margin-top: 1.5rem;
  }
}
</style>
