import { Routes } from '@angular/router';
import { ProductosComponent } from './pages/productos/productos.component';
import { CrearProductoComponent } from './pages/crear-producto/crear-producto.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
	{ path: '', redirectTo: 'login', pathMatch: 'full' },
	{ path: 'login', component: LoginComponent },
	{ path: 'productos', component: ProductosComponent, canActivate: [authGuard] },
	{ path: 'crear-producto', component: CrearProductoComponent },
];
