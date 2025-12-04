import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necessário para o two-way binding ([ngModel])
// import { AuthService } from '../../services/auth.service'; // Iremos usar este depois, mas por enquanto vamos manter a lógica local

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div class="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 space-y-6">
        
        <h1 class="text-4xl font-extrabold text-center text-blue-700">
          Ohana
        </h1>
        <p class="text-center text-gray-500">
          Faça login para começar a votar e criar seus grupos!
        </p>

        <!-- Formulário de Login -->
        <form (ngSubmit)="handleLogin()">
          <div class="space-y-4">
            <!-- Campo E-mail -->
            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <input 
                id="email" 
                type="email" 
                [(ngModel)]="email" 
                name="email"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition duration-150"
                placeholder="seu@email.com"
              />
            </div>

            <!-- Campo Senha -->
            <div>
              <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Senha</label>
              <input 
                id="password" 
                type="password" 
                [(ngModel)]="password" 
                name="password"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500 transition duration-150"
                placeholder="********"
              />
            </div>
            
            <!-- Mensagem de Erro (se houver) -->
            <div *ngIf="errorMessage()" class="text-red-600 text-sm font-medium p-2 bg-red-50 border border-red-200 rounded-lg">
                {{ errorMessage() }}
            </div>

            <!-- Botão de Login -->
            <button 
              type="submit" 
              class="w-full py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 transition duration-150 ease-in-out disabled:opacity-50"
              [disabled]="isLoggingIn()"
            >
              {{ isLoggingIn() ? 'Entrando...' : 'Entrar' }}
            </button>
          </div>
        </form>

        <div class="text-center mt-6">
          <a href="/register" class="text-sm text-orange-600 hover:text-orange-800 hover:underline">
            Não tem uma conta? Cadastre-se
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Certifica-se de que a página de login ocupa a tela inteira */
    :host {
      display: block;
      min-height: 100vh;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  // authService = inject(AuthService); // Será injetado quando criarmos o service
  
  // Signals para o estado do formulário e UI
  email = signal('');
  password = signal('');
  isLoggingIn = signal(false);
  errorMessage = signal('');

  constructor() {
    // Como os componentes de login geralmente não usam o layout principal,
    // o estilo está focado em preencher a tela.
  }

  handleLogin() {
    this.isLoggingIn.set(true);
    this.errorMessage.set('');

    // **LÓGICA DE LOGIN REAL VIRIA AQUI**
    // Ex: this.authService.login(this.email(), this.password()).subscribe(...)
    
    // Simulação de delay para a API
    setTimeout(() => {
      this.isLoggingIn.set(false);
      
      if (this.email() === 'teste@ohana.com' && this.password() === '12345') {
        console.log("Login de simulação OK. Navegar para a Home.");
        // Navegação aqui (ex: window.location.href = '/home'; ou router.navigate(['/home']))
      } else {
        this.errorMessage.set('E-mail ou senha incorretos. Tente: teste@ohana.com / 12345');
      }
    }, 1500);
  }
}