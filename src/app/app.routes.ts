import { Routes } from '@angular/router';
import { ProductosComponent } from './pages/productos/productos.component';
import { CrearProductoComponent } from './pages/crear-producto/crear-producto.component';

export const routes: Routes = [
	{ path: '', redirectTo: 'productos', pathMatch: 'full' },
	{ path: 'productos', component: ProductosComponent },
	{ path: 'crear-producto', component: CrearProductoComponent },
	// future routes: login, home, etc.
];
