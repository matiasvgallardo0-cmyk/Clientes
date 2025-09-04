
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ClientesComponent } from './components/clientes/clientes.component';
import { PhoneFormatPipe } from './pipes/phone-format.pipe';

@NgModule({
  declarations: [AppComponent, ClientesComponent, PhoneFormatPipe],
  imports: [BrowserModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
