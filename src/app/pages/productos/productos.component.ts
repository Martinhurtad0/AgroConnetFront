import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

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
  loading = false;

  constructor(private readonly productService: ProductService) {}

  ngOnInit() {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: products => {
        this.products = products;
        this.applyFilters();
        this.loading = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  handleSearch() {
    this.applyFilters();
  }

  setCategory(filter: string) {
    this.currentFilter = filter;
    this.applyFilters();
  }

  applyFilters() {
    const term = this.searchTerm.trim().toLowerCase();
    let filtered = this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.producer.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.location.toLowerCase().includes(term)
    );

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
    alert('Mensaje enviado:\n' + this.contactMessage);
    this.closeContactModal();
  }
}
