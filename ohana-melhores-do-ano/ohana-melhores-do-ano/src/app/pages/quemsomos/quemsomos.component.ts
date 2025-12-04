import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-who-we-are',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-lg shadow-xl m-4">
      <h2 class="text-3xl font-bold text-gray-700 mb-4">Sobre Nós</h2>
      <p class="text-gray-600">
        Informações sobre os desenvolvedores e a equipe por trás do projeto.
      </p>
      <p class="mt-4 text-sm text-gray-500">Componente: WhoWeAreComponent</p>
    </div>
  `,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhoWeAreComponent {}