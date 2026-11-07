
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductLocalService {

  private readonly STORAGE_KEY = 'local_products';
  private readonly platformId = inject(PLATFORM_ID);

  getAll(): Product[] {
    if (!isPlatformBrowser(this.platformId)) {
      return [];
    }

    const data = localStorage.getItem(this.STORAGE_KEY);

    if (!data) {
      return [];
    }

    try {
      return JSON.parse(data) as Product[];
    } catch {
      return [];
    }
  }

  create(product: Omit<Product, 'id'>): Product {
    if (!isPlatformBrowser(this.platformId)) {
      throw new Error('El almacenamiento local solo está disponible en el navegador.');
    }

    const products = this.getAll();

    const newId = products.length > 0
      ? Math.max(...products.map(p => p.id)) + 1
      : 1;

    const newProduct: Product = {
      ...product,
      id: newId
    };

    products.push(newProduct);

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(products)
    );

    return newProduct;
  }

  delete(id: number): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const products = this.getAll().filter(p => p.id !== id);

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(products)
    );
  }

  update(updatedProduct: Product): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const products = this.getAll();

    const index = products.findIndex(
      p => p.id === updatedProduct.id
    );

    if (index !== -1) {
      products[index] = updatedProduct;

      localStorage.setItem(
        this.STORAGE_KEY,
        JSON.stringify(products)
      );
    }
  }

  clear(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    localStorage.removeItem(this.STORAGE_KEY);
  }
}
