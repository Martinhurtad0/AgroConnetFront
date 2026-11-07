import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Product } from '../../models/product';
import { ProductInlineListComponent } from './product-inline-list.component';
import { ProductLocalService } from '../../services/product-local.service';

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

  constructor(
    private productLocalService: ProductLocalService
  ) {}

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

    this.saving = true;
    this.errorMessage = '';

    const image = typeof this.previewUrl === 'string'
      ? this.previewUrl
      : this.model.image || 'assets/image.png';

    const newProduct: Omit<Product, 'id'> = {
      name: (this.model.name || '').trim(),
      category: this.model.category || 'frutas',
      price: Number(this.model.price) || 0,
      unit: this.model.unit || 'kg',
      location: (this.model.location || '').trim().toLowerCase(),
      producer: (this.model.producer || '').trim(),
      image: image,
      description: (this.model.description || '').trim(),
      available: !!this.model.available
    };

    try {

      // Guardar directamente en localStorage
      const createdProduct =
        this.productLocalService.create(newProduct);

      console.log('Producto creado:', createdProduct);

      this.saving = false;

      // Actualizar listado
      this.listComp?.load();

      // Cerrar y limpiar formulario
      this.toggleCreate(false);

    } catch (error) {

      this.saving = false;

      this.errorMessage =
        'No se pudo guardar el producto. Comprueba el almacenamiento disponible.';
    }
  }

  toggleCreate(show?: boolean) {

    this.showCreate = typeof show === 'boolean'
      ? show
      : !this.showCreate;

    if (this.showCreate) {

      this.model = {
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

    reader.onload = () => {
      this.previewUrl = reader.result;
    };

    reader.onerror = () => {
      this.errorMessage = 'No se pudo cargar la imagen.';
    };

    reader.readAsDataURL(this.selectedFile);
  }
}
