import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-4 bg-white rounded-xl shadow-lg border-t-4 border-blue-600">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Bem-vindo ao seu Dashboard Ohana!</h2>
      <p class="text-gray-600 mb-6">Visão rápida das suas votações e grupos ativos.</p>

      <!-- Seção de Ações Rápidas -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div class="quick-action-card bg-green-500">
          <span class="text-xl font-bold">12</span> Votações em Grupos
        </div>
        <div class="quick-action-card bg-orange-500">
          <span class="text-xl font-bold">3</span> Votações Abertas
        </div>
        <div class="quick-action-card bg-blue-500">
          <span class="text-xl font-bold">5</span> Grupos Ativos
        </div>
      </section>

      <!-- Votações Recentes -->
      <section class="mb-8">
        <h3 class="text-xl font-semibold text-gray-700 border-b pb-2 mb-4">Minhas Últimas Votações</h3>
        
        <div class="card-item border-l-4 border-orange-500 bg-gray-50 hover:shadow-md">
          <p class="font-semibold text-gray-700">Melhor Playlist de Trabalho?</p>
          <button class="small-button">Votar Agora</button>
        </div>
        
        <div class="card-item border-l-4 border-blue-500 bg-gray-50 hover:shadow-md">
          <p class="font-semibold text-gray-700">Quem vai organizar o próximo encontro?</p>
          <button class="small-button">Ver Resultado</button>
        </div>
      </section>
      
      <!-- Grupos do Usuário -->
      <section>
        <h3 class="text-xl font-semibold text-gray-700 border-b pb-2 mb-4">Meus Grupos</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div class="group-summary-card bg-blue-100 border-blue-400">
                <p class="text-lg font-bold">Time de Devs</p>
                <p class="text-sm text-blue-800">1 votação pendente</p>
            </div>
            <div class="group-summary-card bg-gray-100 border-gray-400">
                <p class="text-lg font-bold">Grupo da Família</p>
                <p class="text-sm text-gray-600">Nenhuma votação ativa</p>
            </div>
        </div>
      </section>

    </div>
  `,
  styles: [`
    .quick-action-card {
      color: white;
      padding: 1rem;
      border-radius: 0.5rem;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .card-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      margin-bottom: 0.75rem;
      border-radius: 0.5rem;
      transition: all 0.2s;
    }
    .small-button {
      background-color: #F58000;
      color: white;
      padding: 0.4rem 0.8rem;
      border-radius: 0.25rem;
      font-size: 0.875rem;
      font-weight: 600;
      transition: background-color 0.2s;
      border: none;
      cursor: pointer;
    }
    .small-button:hover {
        background-color: #e37400; 
    }
    .group-summary-card {
        padding: 1rem;
        border-radius: 0.5rem;
        border: 1px solid;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}