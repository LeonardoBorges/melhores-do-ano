import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-what-is',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-lg shadow-xl m-4">
      <h2 class="text-3xl font-bold text-gray-700 mb-4">O Que é o Ohana Melhores do Ano?</h2>
      <p class="text-gray-600">
        Explicação sobre a missão e funcionalidade da plataforma.
      </p>
      <p class="mt-4 text-sm text-gray-500">Componente: WhatIsComponent</p>
    </div>
  `,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatIsComponent {}