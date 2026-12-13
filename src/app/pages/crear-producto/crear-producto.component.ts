import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { Product } from '../../models/product';
import { ProductInlineListComponent } from './product-inline-list.component';
import { ProductService } from '../../services/product.service';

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
    cantidad: 1,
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
  editingProductId?: string;

  @ViewChild(ProductInlineListComponent) listComp?: ProductInlineListComponent;

  constructor(private readonly productService: ProductService) {}

  submit() {
    if (!this.model.name?.trim()) {
      this.errorMessage = 'El nombre del producto es obligatorio.';
      return;
    }

    if (!this.model.producer?.trim()) {
      this.errorMessage = 'El productor es obligatorio.';
      return;
    }

    if (Number(this.model.price) <= 0) {
      this.errorMessage = 'El precio debe ser mayor a cero.';
      return;
    }

    if (Number(this.model.cantidad) <= 0) {
      this.errorMessage = 'La cantidad disponible debe ser mayor a cero.';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const image = this.selectedFile ? '' : this.model.image || 'assets/image.png';

    const newProduct: Omit<Product, 'id'> = {
      name: (this.model.name || '').trim(),
      category: this.model.category || 'frutas',
      price: Number(this.model.price) || 0,
      cantidad: Number(this.model.cantidad) || 1,
      unit: this.model.unit || 'kg',
      location: (this.model.location || '').trim().toLowerCase(),
      producer: (this.model.producer || '').trim(),
      image: image,
      description: (this.model.description || '').trim(),
      available: !!this.model.available
    };

    const request = this.editingProductId
      ? this.productService.update({ ...newProduct, id: this.editingProductId }, this.selectedFile)
      : this.productService.createWithImage(newProduct, this.selectedFile).pipe(map((): void => undefined));

    request.subscribe({
      next: () => {
        this.saving = false;
        this.listComp?.load();
        this.toggleCreate(false);
      },
      error: (error: Error) => {
        this.saving = false;
        this.errorMessage = error.message;
      }
    });
  }

  toggleCreate(show?: boolean) {
    this.showCreate = typeof show === 'boolean'
      ? show
      : !this.showCreate;

    if (this.showCreate) {
      this.resetForm();
    }
  }

  editProduct(product: Product): void {
    this.editingProductId = product.id;
    this.model = { ...product };
    this.selectedFile = undefined;
    this.previewUrl = product.image;
    this.errorMessage = '';
    this.showCreate = true;
  }

  private resetForm(): void {
    this.editingProductId = undefined;
    this.model = {
      name: '',
      category: 'frutas',
      price: 0,
      cantidad: 1,
      unit: 'kg',
      location: '',
      producer: '',
      image: '',
      description: '',
      available: true
    };
    this.selectedFile = undefined;
    this.previewUrl = undefined;
    this.errorMessage = '';
  }

  onFileChange(ev: Event) {

    const input = ev.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      this.selectedFile = undefined;
      this.previewUrl = this.model.image || undefined;
      return;
    }

    this.selectedFile = input.files[0];

    const reader = new FileReader();

    reader.onload = () => {
      this.previewUrl = reader.result;
      this.errorMessage = '';
    };

    reader.onerror = () => {
      this.errorMessage = 'No se pudo cargar la imagen.';
    };

    reader.readAsDataURL(this.selectedFile);
  }
}
