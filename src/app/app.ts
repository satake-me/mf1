import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class Mf1Component {
  readonly activeUsers = signal(128);
  readonly highlights = [
    'Catalogo desacoplado do shell',
    'Entrega independente por equipe',
    'Estado local isolado no remote',
  ];

  incrementUsers(): void {
    this.activeUsers.update((value) => value + 1);
  }
}
