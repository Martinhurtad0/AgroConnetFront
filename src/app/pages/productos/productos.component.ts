import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

// simple UI error state so we don't show raw error objects
interface UiError { message: string }

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];

  // filters
  searchTerm = '';
  currentFilter = 'all';
  locationFilter = '';
  priceFilter = '';

  // contact modal
  showContactModal = false;
  contactMessage = '';
  selectedProduct?: Product;
  errorMessage = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getAll().subscribe({
      next: data => {
        this.products = data;
        this.filteredProducts = [...this.products];
      },
      error: (err: UiError | any) => {
        // set a friendly UI message. Do not expose full error object/stack to users.
        this.errorMessage = err?.message || 'No se pudo conectar al servidor. Intenta más tarde.';
      }
    });
  }

  handleSearch() {
    const term = this.searchTerm.toLowerCase();
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.producer.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.location.toLowerCase().includes(term)
    );
    this.applyFilters();
  }

  setCategory(filter: string) {
    this.currentFilter = filter;
    this.applyFilters();
  }

  applyFilters() {
    let filtered = [...this.filteredProducts];

    if (this.currentFilter !== 'all') {
      filtered = filtered.filter(p => p.category === this.currentFilter);
    }

    if (this.locationFilter) {
      filtered = filtered.filter(p => p.location === this.locationFilter);
    }

    if (this.priceFilter) {
      filtered = filtered.filter(p => {
        const price = p.price;
        switch (this.priceFilter) {
          case '0-5': return price <= 5;
          case '5-15': return price > 5 && price <= 15;
          case '15-30': return price > 15 && price <= 30;
          case '30+': return price > 30;
          default: return true;
        }
      });
    }

    this.filteredProducts = filtered;
  }

  openContactModal(product: Product) {
    this.selectedProduct = product;
    this.contactMessage = `Hola, estoy interesado en tu producto "${product.name}".`;
    this.showContactModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeContactModal() {
    this.showContactModal = false;
    this.selectedProduct = undefined;
    document.body.style.overflow = 'auto';
  }

  sendContact() {
    // placeholder: integrate with ProductService or ContactService later
    alert('Mensaje enviado:\n' + this.contactMessage);
    this.closeContactModal();
  }
}
