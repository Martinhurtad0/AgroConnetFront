import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-inline-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-inline-list.component.html',
  styleUrls: ['./product-inline-list.component.css']
})
export class ProductInlineListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';
  filter: 'all' | 'active' | 'out' = 'all';

  @Output() editProduct = new EventEmitter<Product>();

  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.error = '';
    this.loading = true;
    this.productService.getAll().subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: (error: Error) => {
        this.error = error.message;
        this.loading = false;
      }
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
    this.editProduct.emit(p);
  }

  confirmDelete(id: string) {
    if (!confirm('¿Eliminar este producto? Esta acción no se puede deshacer.')) return;
    this.loading = true;
    this.error = '';
    this.productService.delete(id).subscribe({
      next: () => {
        this.products = this.products.filter(product => product.id !== id);
        this.loading = false;
      },
      error: (error: Error) => {
        this.error = error.message;
        this.loading = false;
      }
    });
  }
}
