import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-inline-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-inline-list.component.html',
  styleUrls: ['./product-inline-list.component.css']
})
export class ProductInlineListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';
  filter: 'all' | 'active' | 'out' = 'all';

  editingId?: number | string;
  editModel: Partial<Product> = {};

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.error = '';
    this.productService.getAll().subscribe({
      next: data => { this.products = data; this.loading = false; },
      error: (e: any) => { this.error = e?.message || 'Error al cargar productos.'; this.loading = false; }
    });
  }

  setFilter(f: 'all' | 'active' | 'out') {
    this.filter = f;
  }

  get filteredProducts(): Product[] {
    if (this.filter === 'all') return this.products;
    if (this.filter === 'active') return this.products.filter(p => p.available);
    return this.products.filter(p => !p.available);
  }

  get counts() {
    return {
      total: this.products.length,
      active: this.products.filter(p => p.available).length,
      out: this.products.filter(p => !p.available).length
    };
  }

  startEdit(p: Product) {
    this.editingId = p.id;
    this.editModel = { ...p };
  }

  cancelEdit() {
    this.editingId = undefined;
    this.editModel = {};
  }

  saveEdit() {
    if (!this.editingId) return;
    const updated: Product = { ...(this.editModel as Product) };
    this.productService.update(updated).subscribe({
      next: () => { this.editingId = undefined; this.editModel = {}; this.load(); },
      error: (e: any) => { this.error = e?.message || 'No se pudo actualizar.'; }
    });
  }

  confirmDelete(id: number | string) {
    if (!confirm('¿Eliminar este producto? Esta acción no se puede deshacer.')) return;
    this.productService.delete(id).subscribe({
      next: () => this.load(),
      error: (e: any) => { this.error = e?.message || 'No se pudo eliminar.'; }
    });
  }
}
