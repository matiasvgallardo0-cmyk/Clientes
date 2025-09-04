
import { Component, OnInit } from '@angular/core';
import { ClientesService } from '../../services/clientes.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  cargando = false;
  error = '';

  constructor(private clientesService: ClientesService) {}

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes(): void {
    this.cargando = true;
    this.error = '';
    this.clientesService.getClientes().subscribe({
      next: (data) => { this.clientes = data; this.cargando = false; },
      error: (err) => { this.error = 'No fue posible cargar los clientes.'; console.error(err); this.cargando = false; }
    });
  }
}
