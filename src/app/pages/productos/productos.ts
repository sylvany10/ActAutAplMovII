import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Producto, ProductosService } from '../../services/productos-services';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',

})
export class Productos {

  productos: Producto[] = [];

  private servicio = inject(ProductosService); // 🔥 AQUÍ ESTABA EL ERROR

  ngOnInit(): void {
    this.servicio.getProductos().subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
      },
      error: (error: unknown) => {
        console.error('Error al cargar productos:', error);
      }
    });
  }

}
