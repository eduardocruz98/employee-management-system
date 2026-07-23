import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  //Para trabajar con router-outet debemos importar el modulo RouterModule
  imports: [RouterModule]
})
export class App {
  protected readonly title = signal('empleados');
}
