
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ClientesComponent } from './clientes.component';
import { ClientesService } from '../../services/clientes.service';
import { PhoneFormatPipe } from '../../pipes/phone-format.pipe';
import { By } from '@angular/platform-browser';

class ClientesServiceStub {
  getClientes() {
    return of([
      { id: 1, nombre: 'Ana', telefono: '+56912345678', pais: 'Chile' },
      { id: 2, nombre: 'Luis', telefono: '+54911223344', pais: 'Argentina' }
    ]);
  }
}

describe('ClientesComponent', () => {
  let component: ClientesComponent;
  let fixture: ComponentFixture<ClientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClientesComponent, PhoneFormatPipe],
      providers: [{ provide: ClientesService, useClass: ClientesServiceStub }]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crearse', () => {
    expect(component).toBeTruthy();
  });

  it('debe renderizar tantas filas como clientes', () => {
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);
  });

  it('debe mostrar teléfono formateado cada 4 caracteres', () => {
    const firstCell = fixture.debugElement.query(By.css('tbody tr td:nth-child(3)')).nativeElement as HTMLElement;
    expect(firstCell.textContent?.trim()).toBe('+569 1234 5678');
  });

  it('muestra mensaje de error cuando el servicio falla', async () => {
    TestBed.resetTestingModule();
    const errSvc = { getClientes: () => throwError('fallo') } as any;
    await TestBed.configureTestingModule({
      declarations: [ClientesComponent, PhoneFormatPipe],
      providers: [{ provide: ClientesService, useValue: errSvc }]
    }).compileComponents();

    const fx = TestBed.createComponent(ClientesComponent);
    fx.detectChanges();
    const errorDiv: HTMLElement | null = fx.debugElement.query(By.css('.error'))?.nativeElement ?? null;
    expect(errorDiv?.textContent).toContain('No fue posible cargar los clientes.');
  });
});
