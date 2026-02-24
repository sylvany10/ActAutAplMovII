import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { authGuard } from './guards/auth-guard';
import { Productos } from './pages/productos/productos';

export const routes: Routes = [
    {path: 'home', component: Home, canActivate: [authGuard]},
    {path: 'productos', component: Productos, canActivate: [authGuard]},

    { path: '', redirectTo: 'login', pathMatch: 'full' }

];
