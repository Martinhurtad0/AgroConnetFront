import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, map, catchError, throwError } from 'rxjs';
import { Product } from '../models/product';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  // keep a small local cache as fallback if needed
  private fallback: Product[] = [];

  constructor(private http: HttpClient) {}

  /**
   * Get products from backend and map to Product[] shape.
   */
  getAll(): Observable<Product[]> {
    const url = `${environment.apiBaseUrl}/api/Products`;
    return this.http.get<any[]>(url).pipe(
      map(items => (items || []).map(i => this.mapFromApi(i))),
      catchError(err => {
        // Log a minimal warning (avoid dumping full error object/stack to console in prod)
        try { console.warn('ProductService.getAll error. status=', err?.status); } catch {}
        // Return a user-friendly error for UI components to display
        return throwError(() => new Error('No se pudo conectar al servidor. Por favor intenta más tarde.'));
      })
    );
  }

  /**
   * Create product in backend. Payload is mapped to the API shape.
   */
  create(product: Product): Observable<Product> {
    const url = `${environment.apiBaseUrl}/api/Products`;
    const payload = this.mapToApi(product);
    return this.http.post<any>(url, payload).pipe(
      map(resp => this.mapFromApi(resp)),
      catchError(err => {
        try { console.warn('ProductService.create error. status=', err?.status); } catch {}
        return throwError(() => new Error('No se pudo crear el producto. Intenta de nuevo más tarde.'));
      })
    );
  }

  /**
   * Create product and upload image file if provided.
   * Sends multipart/form-data when file exists, otherwise JSON.
   */
  createWithImage(product: Product, file?: File): Observable<Product> {
    const url = `${environment.apiBaseUrl}/api/Products`;
    if (!file) {
      return this.create(product);
    }

    const form = new FormData();
    const payload = this.mapToApi(product);
    // append all fields
    Object.keys(payload).forEach(k => {
      const v = (payload as any)[k];
      if (v !== undefined && v !== null) {
        form.append(k, String(v));
      }
    });
    // append file under multiple possible keys for backend compatibility
    form.append('imagen', file, file.name);
    form.append('file', file, file.name);

    return this.http.post<any>(url, form).pipe(
      map(resp => this.mapFromApi(resp)),
      catchError(err => {
        try { console.warn('ProductService.createWithImage error. status=', err?.status); } catch {}
        return throwError(() => new Error('No se pudo crear el producto con imagen. Intenta de nuevo más tarde.'));
      })
    );
  }

  update(product: Product): Observable<Product> {
    const id = product.id;
    const url = `${environment.apiBaseUrl}/api/Products/${id}`;
    const payload = this.mapToApi(product);
    return this.http.put<any>(url, payload).pipe(
      map(resp => this.mapFromApi(resp)),
      catchError(err => {
        try { console.warn('ProductService.update error. status=', err?.status); } catch {}
        return throwError(() => new Error('No se pudo actualizar el producto. Intenta de nuevo más tarde.'));
      })
    );
  }

  delete(id: number | string): Observable<void> {
    const url = `${environment.apiBaseUrl}/api/Products/${id}`;
    return this.http.delete<void>(url).pipe(
      catchError(err => {
        try { console.warn('ProductService.delete error. status=', err?.status); } catch {}
        return throwError(() => new Error('No se pudo eliminar el producto. Intenta de nuevo más tarde.'));
      })
    );
  }

  private mapFromApi(i: any): Product {
    return {
      id: Number(i.id ?? i.ID ?? i.Id ?? 0),
      name: String(i.nombre ?? i.name ?? ''),
      category: String(i.categoria ?? i.category ?? 'otros'),
      price: Number(i.precio ?? i.price ?? 0),
      unit: String(i.unidad ?? i.unit ?? (i.cantidad ? 'kg' : 'unidad')),
      location: String(i.ubicacion ?? i.location ?? '').toLowerCase(),
      producer: String(i.proveedor ?? i.producer ?? ''),
      // API may return image under several keys: imagenUrl, imagen or image
      image: String(i.imagenUrl ?? i.imagen ?? i.image ?? 'assets/image.png'),
      description: String(i.descripcion ?? i.description ?? ''),
      available: Boolean(i.disponible ?? i.available ?? true)
    } as Product;
  }

  private mapToApi(p: Product) {
    // Build payload dynamically: include imagenUrl only when present
    const out: any = {
      nombre: p.name,
      precio: p.price,
      cantidad: 1,
      unidad: p.unit,
      proveedor: p.producer,
      descripcion: p.description,
      ubicacion: p.location
    };
    if (p.image) {
      out.imagenUrl = p.image;
    }
    return out;
  }
}
