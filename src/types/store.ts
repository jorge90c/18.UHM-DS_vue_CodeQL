export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    stock: number;
    year?: number;
    image: string;
    images?: string[];
}

export interface Category {
    id: string;
    name: string;
    products: Product[];
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface StoreState {
    categories: Category[];
    cart: CartItem[];
    orderPlaced: boolean;
}
