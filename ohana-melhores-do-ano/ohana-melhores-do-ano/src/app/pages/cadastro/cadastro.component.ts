import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common'; // Para usar @if

// Interface para o modelo de dados do usuário
interface UserRegistration {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgIf],
  template: `
    <!-- Container Principal Centrado -->
    <div class="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4 sm:p-6">
      
      <!-- Card do Formulário de Cadastro -->
      <div class="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6 transform transition-all duration-300 hover:shadow-indigo-500/30">
        
        <header class="text-center">
          <h1 class="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-2">
            Criar Conta
          </h1>
          <p class="text-gray-600 dark:text-gray-400">Junte-se a nós em menos de um minuto!</p>
        </header>

        <!-- Mensagem de Sucesso (apenas para demonstração) -->
        @if (registrationSuccess()) {
          <div class="p-4 mb-4 text-sm text-green-700 bg-green-100 rounded-lg dark:bg-green-800 dark:text-green-200" role="alert">
            <span class="font-medium">Sucesso!</span> Usuário cadastrado com sucesso (dados no console).
          </div>
        }

        <!-- Formulário de Cadastro -->
        <form (ngSubmit)="onSubmit()" class="space-y-4">
          
          <!-- Campo Nome -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Completo</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              [(ngModel)]="user.name"
              required
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white transition duration-200"
              placeholder="Seu nome"
            >
          </div>

          <!-- Campo Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-mail</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              [(ngModel)]="user.email"
              required
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white transition duration-200"
              placeholder="seu.email@exemplo.com"
            >
          </div>

          <!-- Campo Senha -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Senha</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              [(ngModel)]="user.password"
              required
              minlength="6"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white transition duration-200"
              placeholder="Mínimo 6 caracteres"
            >
          </div>

          <!-- Campo Confirmação de Senha -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirme a Senha</label>
            <input 
              type="password" 
              id="confirmPassword" 
              name="confirmPassword" 
              [(ngModel)]="user.confirmPassword"
              required
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50 dark:bg-gray-700 dark:text-white transition duration-200"
              placeholder="Confirme sua senha"
            >
          </div>
          
          <!-- Mensagem de Erro (Validação de Senhas) -->
          @if (passwordMismatch()) {
            <p class="text-sm text-red-600 dark:text-red-400">As senhas não coincidem!</p>
          }
          
          <!-- Botão de Cadastro -->
          <button 
            type="submit"
            [disabled]="passwordMismatch()"
            class="w-full py-3 px-4 rounded-lg shadow-lg text-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition duration-300 ease-in-out transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Cadastrar
          </button>
        </form>

        <!-- Link para Login -->
        <footer class="text-center mt-4">
          <p class="text-sm text-gray-500 dark:text-gray-400">
            Já tem uma conta? 
            <a href="#" class="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition duration-200">
              Faça Login
            </a>
          </p>
        </footer>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Registration {
  
}