import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Product } from '../models/product';
import { environment } from '../../environments/environment';

interface ProductApiDto {
  id?: number | string;
  ID?: number | string;
  Id?: number | string;
  nombre?: string;
  name?: string;
  Name?: string;
  categoria?: string;
  category?: string;
  Category?: string;
  precio?: number | string;
  price?: number | string;
  Price?: number | string;
  cantidad?: number | string;
  Cantidad?: number | string;
  quantity?: number | string;
  Quantity?: number | string;
  unidad?: string;
  unit?: string;
  Unit?: string;
  ubicacion?: string;
  location?: string;
  Location?: string;
  proveedor?: string;
  producer?: string;
  Producer?: string;
  imagenUrl?: string;
  ImagenUrl?: string;
  imagen?: string;
  image?: string;
  Image?: string;
  descripcion?: string;
  description?: string;
  Description?: string;
  disponible?: boolean | string | number;
  available?: boolean | string | number;
  Available?: boolean | string | number;
}

interface ProductApiPayload {
  nombre: string;
  categoria: string;
  precio: number;
  cantidad: number;
  unidad: string;
  proveedor: string;
  descripcion: string;
  ubicacion: string;
  disponible: boolean;
  imagenUrl?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly url = `${environment.apiBaseUrl}/api/Products`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<ProductApiDto[]>(this.url).pipe(
      map(items => items.map(item => this.mapFromApi(item))),
      catchError(() => throwError(() => new Error('No se pudo cargar la lista de productos. Intenta de nuevo más tarde.')))
    );
  }

  create(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<ProductApiDto>(this.url, this.mapToApi(product)).pipe(
      map(item => this.mapFromApi(item)),
      catchError(() => throwError(() => new Error('No se pudo crear el producto. Intenta de nuevo más tarde.')))
    );
  }

  createWithImage(product: Omit<Product, 'id'>, file?: File): Observable<Product> {
    if (!file) {
      return this.create(product);
    }

    const formData = new FormData();
    const payload = this.mapToApi(product);
    const fields: Array<keyof ProductApiPayload> = [
      'nombre',
      'categoria',
      'precio',
      'cantidad',
      'unidad',
      'proveedor',
      'descripcion',
      'ubicacion',
      'disponible',
      'imagenUrl'
    ];

    for (const field of fields) {
      const value = payload[field];
      if (value !== undefined) {
        formData.append(field, String(value));
      }
    }
    formData.append('imagen', file, file.name);
    formData.append('file', file, file.name);

    return this.http.post<ProductApiDto>(this.url, formData).pipe(
      map(item => this.mapFromApi(item)),
      catchError(() => throwError(() => new Error('No se pudo crear el producto con imagen. Intenta de nuevo más tarde.')))
    );
  }

  update(product: Product, file?: File): Observable<void> {
    const formData = new FormData();
    formData.append('Id', product.id);
    formData.append('Nombre', product.name);
    formData.append('Precio', String(product.price));
    formData.append('Cantidad', String(product.cantidad));
    formData.append('Unidad', product.unit);
    formData.append('Proveedor', product.producer);
    formData.append('Descripcion', product.description);

    if (file) {
      formData.append('ImagenFile', file, file.name);
    }

    return this.http.put<void>(`${this.url}/${encodeURIComponent(product.id)}`, formData).pipe(
      catchError(() => throwError(() => new Error('No se pudo actualizar el producto. Intenta de nuevo más tarde.')))
    );
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${encodeURIComponent(id)}`).pipe(
      catchError(() => throwError(() => new Error('No se pudo eliminar el producto. Intenta de nuevo más tarde.')))
    );
  }

  private mapFromApi(item: ProductApiDto): Product {
    const available = item.disponible ?? item.available ?? item.Available ?? true;

    return {
      id: String(item.id ?? item.ID ?? item.Id ?? ''),
      name: String(item.nombre ?? item.name ?? item.Name ?? ''),
      category: String(item.categoria ?? item.category ?? item.Category ?? 'otros').toLowerCase(),
      price: Number(item.precio ?? item.price ?? item.Price ?? 0),
      cantidad: Number(item.cantidad ?? item.Cantidad ?? item.quantity ?? item.Quantity ?? 1),
      unit: String(item.unidad ?? item.unit ?? item.Unit ?? 'unidad'),
      location: String(item.ubicacion ?? item.location ?? item.Location ?? '').toLowerCase(),
      producer: String(item.proveedor ?? item.producer ?? item.Producer ?? ''),
      image: String(item.imagenUrl ?? item.ImagenUrl ?? item.imagen ?? item.image ?? item.Image ?? 'assets/image.png'),
      description: String(item.descripcion ?? item.description ?? item.Description ?? ''),
      available: typeof available === 'string'
        ? available.toLowerCase() !== 'false'
        : Boolean(available)
    };
  }

  private mapToApi(product: Omit<Product, 'id'> | Product): ProductApiPayload {
    const payload: ProductApiPayload = {
      nombre: product.name,
      categoria: product.category,
      precio: product.price,
      cantidad: product.cantidad,
      unidad: product.unit,
      proveedor: product.producer,
      descripcion: product.description,
      ubicacion: product.location,
      disponible: product.available
    };

    if (product.image) {
      payload.imagenUrl = product.image;
    }

    return payload;
  }
}
