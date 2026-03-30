import { reactive, computed } from 'vue';
import type { Product, Category, StoreState } from '../types/store';

const state = reactive<StoreState>({
  categories: [],
  cart: [],
  orderPlaced: false,
});

export function useStore() {
  const cartItemCount = computed(() =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0)
  );

  const cartTotal = computed(() =>
    state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  function addToCart(product: Product) {
    if (product.stock <= 0) return;
    const existing = state.cart.find((i) => i.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      state.cart.push({ product, quantity: 1 });
    }
    product.stock--;
    state.orderPlaced = false;
  }

  function removeFromCart(product: Product) {
    const index = state.cart.findIndex((i) => i.product.id === product.id);
    if (index === -1) return;
    const item = state.cart[index]!;
    item.quantity--;
    product.stock++;
    if (item.quantity === 0) {
      state.cart.splice(index, 1);
    }
  }

  function clearCart() {
    state.cart.forEach((item) => {
      item.product.stock += item.quantity;
    });
    state.cart = [];
  }

  function checkout() {
    state.cart = [];
    state.orderPlaced = true;
  }

  function addCategory(name: string, id?: string): boolean {
    const trimmedName = name.trim();
    const trimmedId = (id || name).trim().toLowerCase().replace(/\s+/g, '-');
    if (!trimmedName) return false;
    if (state.categories.find((c) => c.name.toLowerCase() === trimmedName.toLowerCase())) return false;
    state.categories.push({
      id: trimmedId || `cat-${Date.now()}`,
      name: trimmedName,
      products: [],
    });
    return true;
  }

  function addProduct(categoryId: string, product: Product): boolean {
    const category = state.categories.find((c) => c.id === categoryId);
    if (!category) return false;
    category.products.push({ ...product });
    return true;
  }

  function initCategories(data: Category[]) {
    state.categories = data;
  }

  return {
    state,
    cartItemCount,
    cartTotal,
    addToCart,
    removeFromCart,
    clearCart,
    checkout,
    addCategory,
    addProduct,
    initCategories,
  };
}
