import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductInlineListComponent } from './product-inline-list.component';

@Component({
  selector: 'app-crear-producto',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ProductInlineListComponent],
  templateUrl: './crear-producto.component.html',
  styleUrls: ['./crear-producto.component.css']
})
export class CrearProductoComponent {
  model: Partial<Product> = {
    name: '',
    category: 'frutas',
    price: 0,
    unit: 'kg',
    location: '',
    producer: '',
    image: '',
    description: '',
    available: true
  };

  saving = false;
  errorMessage = '';
  selectedFile?: File;
  previewUrl?: string | ArrayBuffer | null;
  showCreate = false;

  @ViewChild(ProductInlineListComponent) listComp?: ProductInlineListComponent;

  constructor(private productService: ProductService, private router: Router) {}

  submit() {
    this.saving = true;
    // Build full Product object - ProductService will set id
    const newProduct: Product = {
      id: 0,
      name: (this.model.name || '').trim(),
      category: this.model.category || 'frutas',
      price: Number(this.model.price) || 0,
      unit: this.model.unit || 'kg',
      location: (this.model.location || '').trim().toLowerCase(),
      producer: (this.model.producer || '').trim(),
      image: this.model.image || 'assets/image.png',
      description: (this.model.description || '').trim(),
      available: !!this.model.available
    };

    // if a file was selected, use multipart upload
    const upload$ = this.selectedFile ? this.productService.createWithImage(newProduct, this.selectedFile) : this.productService.create(newProduct);

    upload$.subscribe({
      next: () => {
        this.saving = false;
        // refresh inline list if present
        try { this.listComp?.load(); } catch {}
        // optionally hide create form
        this.showCreate = false;
      },
      error: (err: any) => {
        this.saving = false;
        this.errorMessage = err?.message || 'Error al guardar el producto. Intenta de nuevo.';
      }
    });
  }

  toggleCreate(show?: boolean) {
    this.showCreate = typeof show === 'boolean' ? show : !this.showCreate;
    if (this.showCreate) {
      // reset form state
      this.model = { name: '', category: 'frutas', price: 0, unit: 'kg', location: '', producer: '', image: '', description: '', available: true };
      this.selectedFile = undefined;
      this.previewUrl = undefined;
      this.errorMessage = '';
    }
  }

  onFileChange(ev: Event) {
    const input = ev.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      this.selectedFile = undefined;
      this.previewUrl = undefined;
      return;
    }
    this.selectedFile = input.files[0];
    const reader = new FileReader();
    reader.onload = () => this.previewUrl = reader.result;
    reader.readAsDataURL(this.selectedFile);
  }
}
