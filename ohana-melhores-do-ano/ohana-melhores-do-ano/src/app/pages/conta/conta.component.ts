import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conta',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-4 sm:p-8 bg-white rounded-xl shadow-2xl m-4">
      <h2 class="text-3xl font-extrabold text-blue-800 mb-6 border-b pb-2">
        Configurações do Meu Perfil
      </h2>

      <!-- Card de Informações Básicas -->
      <div class="space-y-4">
        <h3 class="text-xl font-semibold text-gray-700">Informações Pessoais</h3>
        
        <div class="flex flex-col sm:flex-row items-start sm:items-center py-2 border-b">
          <label class="w-full sm:w-1/4 text-gray-500 font-medium">Nome de Usuário:</label>
          <span class="w-full sm:w-3/4 text-gray-900 font-bold">{{ userName() }}</span>
        </div>

        <div class="flex flex-col sm:flex-row items-start sm:items-center py-2 border-b">
          <label class="w-full sm:w-1/4 text-gray-500 font-medium">E-mail:</label>
          <span class="w-full sm:w-3/4 text-gray-900">{{ userEmail() }}</span>
        </div>

        <div class="flex flex-col sm:flex-row items-start sm:items-center py-2">
          <label class="w-full sm:w-1/4 text-gray-500 font-medium">Data de Criação:</label>
          <span class="w-full sm:w-3/4 text-gray-900">{{ creationDate() }}</span>
        </div>
      </div>
      
      <!-- Seção de Ações -->
      <div class="mt-8 pt-6 border-t border-gray-200 space-y-4">
        <h3 class="text-xl font-semibold text-gray-700">Ações de Segurança</h3>

        <button 
          (click)="changePassword()"
          class="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg shadow transition duration-150"
        >
          Alterar Senha
        </button>
        
        <button 
          (click)="deleteAccount()"
          class="w-full sm:w-auto ml-0 sm:ml-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow transition duration-150"
        >
          Excluir Conta
        </button>
      </div>

    </div>
  `,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContaComponent {
  // Usando Signals para simular dados do usuário
  userName = signal('OhanaUser_123');
  userEmail = signal('usuario@ohana.com');
  creationDate = signal(new Date().toLocaleDateString('pt-BR'));

  changePassword() {
    console.log('Abrir modal para alteração de senha.');
    // Aqui viria a lógica para abrir um modal ou navegar para uma tela de alteração
  }

  deleteAccount() {
    console.log('Abrir modal de confirmação para exclusão.');
    // Lógica sensível de exclusão de conta
  }
}