<template>
  <div class="admin-wrapper">
    <transition name="toast">
      <div v-if="successPopup" class="admin-toast shadow-lg">
        <div class="d-flex align-items-center gap-3">
          <i class="bi bi-check2-circle fs-3 text-success"></i>
          <div class="toast-content">
            <p class="mb-0 text-dark">{{ successPopup.title }}</p>
            <p class="mb-0 small text-muted">{{ successPopup.message }}</p>
          </div>
        </div>
      </div>
    </transition>

    <div v-if="!isLoggedIn" class="modal d-block" tabindex="-1" style="background-color: rgba(255,255,255,0.9); z-index: 1060;">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border shadow-sm">
          <div class="modal-header bg-white border-0">
            <h5 class="modal-title fw-normal">Acceso administrador</h5>
            <button type="button" class="btn-close" @click="$emit('close')"></button>
          </div>
          <div class="modal-body py-4">
            <div class="mb-3 px-3">
              <label for="adminUser" class="form-label small text-muted text-uppercase" style="letter-spacing:1px;">Usuario</label>
              <input type="text" v-model="loginForm.user" class="form-control" placeholder="admin" @keyup.enter="handleLogin" />
            </div>
            <div class="mb-3 px-3">
              <label for="adminPassword" class="form-label small text-muted text-uppercase" style="letter-spacing:1px;">Contraseña</label>
              <input type="password" v-model="loginForm.password" class="form-control" placeholder="123456" @keyup.enter="handleLogin" />
              <div v-if="loginError" class="text-danger small mt-2">
                Credenciales incorrectas. Intente de nuevo.
              </div>
            </div>
          </div>
          <div class="modal-footer border-0 justify-content-center pb-4">
            <button type="button" class="btn btn-outline-secondary px-4 me-2 fw-normal" @click="$emit('close')">Cancelar</button>
            <button type="button" class="btn btn-primary px-5 fw-normal" @click="handleLogin">Entrar</button>
          </div>
        </div>
      </div>
    </div>

    <section v-if="isLoggedIn" class="admin-panel border-top bg-white shadow-lg d-block admin-visible">
      <div class="container py-4">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h5 mb-0 fw-normal text-secondary">Panel de Gestión</h2>
          <div class="d-flex gap-2">
            <button class="btn btn-link text-danger text-decoration-none btn-sm fw-normal" @click="isLoggedIn = false">
              Cerrar sesión
            </button>
            <button class="btn btn-outline-secondary btn-sm px-3 fw-normal" @click="$emit('close')">
              Cerrar
            </button>
          </div>
        </div>
        
        <ul class="nav nav-tabs mb-4 border-0" id="adminTabs">
          <li class="nav-item">
            <button 
              type="button" 
              class="nav-link border-0 px-4 fw-normal" 
              :class="{ active: activeTab === 'category' }"
              @click="activeTab = 'category'"
            >
              Nueva Categoría
            </button>
          </li>
          <li class="nav-item">
            <button 
              type="button" 
              class="nav-link border-0 px-4 fw-normal" 
              :class="{ active: activeTab === 'product' }"
              @click="activeTab = 'product'"
            >
              Nuevo Producto
            </button>
          </li>
        </ul>

        <div class="row g-4">
          <div v-if="activeTab === 'category'" class="col-12 col-md-6 mx-auto">
            <div class="p-4 border rounded-3 bg-light">
              <h3 class="h6 mb-3 fw-normal">Datos de Categoría</h3>
              <div class="mb-3">
                <label class="form-label small text-muted">ID</label>
                <input type="text" v-model="categoryForm.id" class="form-control" placeholder="aventura" />
              </div>
              <div class="mb-4">
                <label class="form-label small text-muted">Nombre</label>
                <input type="text" v-model="categoryForm.name" class="form-control" placeholder="Aventura y Sueños" />
              </div>
              <button class="btn btn-primary w-100 py-2 fw-normal" type="button" @click="submitCategory">
                Guardar Categoría
              </button>
              <div v-if="categoryError" class="text-danger small mt-2">{{ categoryError }}</div>
            </div>
          </div>

          <div v-if="activeTab === 'product'" class="col-12">
            <div class="p-4 border rounded-3">
              <h3 class="h6 mb-4 fw-normal text-muted">Añadir nuevo libro</h3>
              <div class="row g-3">
                <div class="col-md-4">
                  <label class="form-label small text-muted">Código</label>
                  <input type="text" v-model="productForm.id" class="form-control" placeholder="LIB-XXX" />
                </div>
                <div class="col-md-4">
                  <label class="form-label small text-muted">Categoría</label>
                  <select v-model="productForm.categoryId" class="form-select">
                    <option value="">Seleccionar...</option>
                    <option v-for="cat in state.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                  </select>
                </div>
                <div class="col-md-4">
                  <label class="form-label small text-muted">Título</label>
                  <input type="text" v-model="productForm.title" class="form-control" placeholder="Nombre completo" />
                </div>
                
                <div class="col-md-6">
                  <label class="form-label small text-muted">Precio (€)</label>
                  <input type="number" step="0.01" v-model.number="productForm.price" class="form-control" />
                </div>
                <div class="col-md-6">
                  <label class="form-label small text-muted">Stock inicial</label>
                  <input type="number" v-model.number="productForm.stock" class="form-control" min="1" step="1"/>
                </div>
                
                <div class="col-12">
                   <label class="form-label small text-muted d-block mt-2">Imagen de Portada</label>
                   <input type="file" @change="handleImageUpload" class="form-control" accept="image/*" ref="fileInput" />
                </div>
                
                <div v-if="productForm.image" class="col-12 text-center mt-3 scale-up">
                  <div class="d-inline-block p-1 border rounded bg-white overflow-hidden" style="width:100px; height:120px;">
                    <img :src="productForm.image" alt="Preview" class="w-100 h-100 object-fit-cover" />
                  </div>
                </div>
              </div>
              
              <button class="btn btn-success w-100 mt-4 py-2 fw-normal" type="button" @click="submitProduct">
                Publicar en catálogo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useStore } from '../composables/useStore';

defineEmits(['close']);

const { state, addCategory, addProduct } = useStore();

const isLoggedIn = ref(false);
const loginError = ref(false);
const loginForm = reactive({ user: '', password: '' });

const activeTab = ref<'category' | 'product'>('category');
const fileInput = ref<HTMLInputElement | null>(null);

const categoryForm = reactive({ id: '', name: '' });
const productForm = reactive({
  id: '',
  categoryId: '',
  title: '',
  year: undefined,
  description: '',
  price: 0,
  stock: 0,
  image: ''
});

const successPopup = ref<{ title: string; message: string } | null>(null);
const categoryError = ref('');

function showSuccess(title: string, message: string) {
  successPopup.value = { title, message };
  setTimeout(() => { successPopup.value = null; }, 4000);
}

function handleLogin() {
  if (loginForm.user === 'admin' && loginForm.password === '123456') {
    isLoggedIn.value = true;
    loginError.value = false;
  } else {
    loginError.value = true;
  }
}

function submitCategory() {
  categoryError.value = '';
  if (!categoryForm.name.trim()) {
    categoryError.value = 'Requerido.';
    return;
  }
  const success = addCategory(categoryForm.name, categoryForm.id);
  if (success) {
    showSuccess('Categoría Creada', `Se ha añadido correctamente.`);
    categoryForm.name = '';
    categoryForm.id = '';
  } else {
    categoryError.value = 'Ya existe.';
  }
}

function submitProduct() {
  if (!productForm.id || !productForm.categoryId || !productForm.title || !productForm.image) {
    alert('Campos incompletos.');
    return;
  }
  const success = addProduct(productForm.categoryId, { ...productForm } as any);
  if (success) {
    showSuccess('Libro Publicado', `Ya está en el catálogo.`);
    Object.assign(productForm, { id: '', categoryId: '', title: '', description: '', price: 0, stock: 0, image: '' });
    if (fileInput.value) fileInput.value.value = '';
  }
}

function handleImageUpload(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => { productForm.image = event.target?.result as string; };
  reader.readAsDataURL(file);
}
</script>

<style scoped>
.admin-toast {
  position: fixed;
  top: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  padding: 0.75rem 1.5rem;
  border-radius: 2rem;
  z-index: 2200;
  border: 1px solid #e2e8f0;
}

.toast-enter-active, .toast-leave-active { transition: all 0.4s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, -20px); }

.admin-panel {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 85vh;
  z-index: 1050;
  overflow-y: auto;
  border-top: 1px solid #eee;
}

.nav-tabs .nav-link.active {
  background-color: transparent;
  color: #007bff;
  border-bottom: 2px solid #007bff !important;
}

.scale-up {
  animation: scaleUp 0.3s ease-out;
}

@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
</style>