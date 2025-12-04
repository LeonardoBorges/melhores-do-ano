import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-grupos',
  standalone: true, // Garante que é um componente autônomo
  imports: [CommonModule],
  template: `
    <div class="p-4 sm:p-8 bg-white rounded-xl shadow-2xl m-4">
      <h2 class="text-3xl font-extrabold text-blue-800 mb-6 border-b pb-2">
        Meus Grupos Ohana
      </h2>

      <div class="mb-6 flex justify-end">
        <button 
          (click)="openCreateGroupModal()"
          class="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-150"
        >
          + Novo Grupo
        </button>
      </div>

      <!-- Lista de Grupos - Usa o Signal 'groups()' do GroupService -->
      <div *ngIf="groupService.groups().length > 0; else noGroups" class="space-y-4">
        <div *ngFor="let group of groupService.groups()" class="group-card">
          <div class="flex justify-between items-center">
            <div>
              <p class="text-xl font-bold text-gray-800">{{ group.name }}</p>
              <p class="text-sm text-gray-500">Membros: {{ group.members }}</p>
            </div>
            <div class="text-right">
              <span [class]="getStatusClass(group.status)">
                {{ group.status }}
              </span>
              <button class="detail-button ml-3">Ver</button>
            </div>
          </div>
        </div>
      </div>

      <ng-template #noGroups>
        <div class="text-center p-10 border-2 border-dashed border-gray-300 rounded-lg">
          <p class="text-lg text-gray-500">Você ainda não faz parte de nenhum grupo. Crie um!</p>
          <button 
            (click)="openCreateGroupModal()"
            class="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
          >
            Criar Primeiro Grupo
          </button>
        </div>
      </ng-template>

    </div>
  `,
  styles: [`
    /* Estilos Tailwind customizados para o cartão de grupo */
    .group-card {
      padding: 1.5rem;
      background-color: #f7f9fb;
      border-radius: 10px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      border-left: 5px solid #196CF5;
      transition: background-color 0.2s;
    }
    .group-card:hover {
      background-color: #eef2f6;
    }
    .status-aberto {
      color: #10B981; /* Verde */
      font-weight: 600;
    }
    .status-fechado {
      color: #EF4444; /* Vermelho */
      font-weight: 600;
    }
    .detail-button {
      background-color: #196CF5;
      color: white;
      padding: 0.3rem 0.8rem;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      transition: background-color 0.2s;
    }
    .detail-button:hover {
      background-color: #1059d0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GruposComponent {
 
}