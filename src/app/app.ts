import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PinSecurityComponent } from './ui/components/pin-security/pin-security.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PinSecurityComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('web-component-prueba');
    public showSecurityPIN = signal<boolean>(false);

  showModal() {
    this.showSecurityPIN.set(true);
  }

  fnSucces(event: any): void {
    console.log('evento en el padre: ', event);
  }
}
