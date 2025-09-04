
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ClientesService } from './clientes.service';
import { Cliente } from '../models/cliente.model';

describe('ClientesService', () => {
  let service: ClientesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ClientesService]
    });
    service = TestBed.inject(ClientesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe obtener clientes desde /api/clientes', () => {
    const mock: Cliente[] = [
      { id: 1, nombre: 'Ana', telefono: '+56912345678', pais: 'Chile' },
      { id: 2, nombre: 'Luis', telefono: '+54911223344', pais: 'Argentina' }
    ];

    service.getClientes().subscribe(data => {
      expect(data.length).toBe(2);
      expect(data[0].nombre).toBe('Ana');
      expect(data[1].pais).toBe('Argentina');
    });

    const req = httpMock.expectOne('/api/clientes');
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });
});
