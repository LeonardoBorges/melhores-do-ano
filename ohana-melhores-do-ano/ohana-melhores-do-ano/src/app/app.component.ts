import { Component, signal, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common'; // Módulo necessário para *ngFor e *ngIf
import { RouterOutlet } from '@angular/router'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Importando módulos essenciais para que *ngFor e <router-outlet> funcionem
  imports: [RouterOutlet, CommonModule], 
  // Removendo templateUrl e styleUrl, pois o template e o estilo estão inline
  template: `
    <div class="app-container">
      <!-- BOTÃO DE ABRIR/FECHAR SIDEBAR (Visível em mobile e tablet) -->
      <button 
        (click)="toggleSidebar()" 
        class="menu-button"
        [class.hidden]="isSidebarOpen()"
        aria-label="Abrir menu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>

      <!-- SIDEBAR -->
      <aside 
        class="sidebar-menu"
        [class.open]="isSidebarOpen()"
      >
        <!-- Fechar botão (somente em mobile) -->
        <button 
          (click)="toggleSidebar()" 
          class="close-button"
          aria-label="Fechar menu"
        >
          &times;
        </button>
        
        <!-- Bloco do Perfil -->
        <div class="profile-block">
          <div class="profile-picture">
            <!-- Ícone de usuário como placeholder -->
            <svg class="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
          </div>
          <p class="text-white text-lg font-bold">Olá, Usuário!</p>
          <a href="/conta" class="text-orange-500 hover:underline text-sm">Editar Cadastro</a>
        </div>

        <!-- Links de Navegação -->
        <nav class="flex flex-col space-y-2 p-4">
          <a *ngFor="let link of links" [href]="link.path" class="nav-link">
            {{ link.name }}
          </a>
        </nav>

        <!-- Opção de Logout -->
        <div class="mt-auto p-4 border-t border-blue-600">
          <a (click)="logout()" class="nav-link cursor-pointer hover:bg-red-700">
            Sair (Logout)
          </a>
        </div>
      </aside>

      <!-- CONTEÚDO PRINCIPAL (Main Content) -->
      <main class="main-content">
        <!-- Título principal -->
        <h1 class="text-3xl font-extrabold mb-6 text-blue-800">Seu Dashboard de Votações</h1>

        <!-- Esta é a área reservada onde o conteúdo das rotas (ex: HomeComponent, GruposComponent) será carregado -->
        <router-outlet></router-outlet>
        
        <!-- Conteúdo de Exemplo do Dashboard (visível até configurarmos as rotas) -->
        <section class="dashboard-section">
          <h2 class="section-title">Minhas Últimas Votações</h2>
          
          <div class="card bg-white shadow-lg border-l-4 border-orange-500">
            <p class="text-gray-700 font-semibold">Quem é o mais focado na academia?</p>
            <p class="text-sm text-gray-500 mt-1">Meu voto: **Manu**</p>
            <button class="small-button">Ver Detalhes</button>
          </div>
          
          <div class="card bg-white shadow-lg border-l-4 border-orange-500">
            <p class="text-gray-700 font-semibold">Maior Cozinheiro(a) do Grupo?</p>
            <p class="text-sm text-gray-500 mt-1">Meu voto: **Eu Mesmo!**</p>
            <button class="small-button">Ver Detalhes</button>
          </div>
        </section>

        <!-- Amostra dos Grupos que o Usuário Participa -->
        <section class="dashboard-section">
          <h2 class="section-title">Meus Grupos</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div class="group-card">
              <p class="group-name">Grupo do Churras 2024</p>
              <p class="group-status">2 Votações Abertas</p>
            </div>
            <div class="group-card">
              <p class="group-name">Família Silva</p>
              <p class="group-status">Resultados Liberados!</p>
            </div>
          </div>
          <button class="big-button mt-6">Criar Novo Grupo</button>
        </section>

      </main>
    </div>
  `,
  // O 'style' contém todo o CSS necessário, incluindo a parte responsiva e as cores.
  styles: [`
    /* Variáveis de Cores */
    :host {
      --primary-blue: #196CF5;
      --secondary-orange: #F58000;
      --text-gray: #1f2937; /* Cinza escuro para o texto */
      --bg-light: #f3f4f6; /* Fundo claro */
    }

    /* Estrutura Principal */
    .app-container {
      display: flex;
      min-height: 100vh;
      background-color: var(--bg-light);
    }

    /* Botão de Menu (Mobile) */
    .menu-button {
      position: fixed;
      top: 1rem;
      left: 1rem;
      z-index: 50;
      background-color: var(--primary-blue);
      color: white;
      padding: 0.5rem;
      border-radius: 0.5rem;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      transition: opacity 0.3s;
      border: none;
    }
    
    .menu-button.hidden {
        opacity: 0;
        pointer-events: none;
    }

    /* SIDEBAR - Comportamento Responsivo */
    .sidebar-menu {
      display: flex;
      flex-direction: column;
      width: 250px;
      background-color: var(--primary-blue);
      color: white;
      box-shadow: 2px 0 5px rgba(0, 0, 0, 0.2);
      transition: transform 0.3s ease-in-out;
      z-index: 40;
      flex-shrink: 0;
    }

    /* Mobile: Esconde a sidebar por padrão */
    @media (max-width: 767px) {
      .sidebar-menu {
        position: fixed;
        height: 100%;
        transform: translateX(-100%);
      }
      .sidebar-menu.open {
        transform: translateX(0);
      }
    }

    /* Desktop: Sidebar sempre visível */
    @media (min-width: 768px) {
      .menu-button {
        display: none !important;
      }
    }
    
    .close-button {
      position: absolute;
      top: 1rem;
      right: 1rem;
      color: white;
      font-size: 2rem;
      line-height: 1;
      background: none;
      border: none;
      cursor: pointer;
      display: block; /* Visível por padrão em mobile */
    }

    /* Desktop: Esconde o botão de fechar */
    @media (min-width: 768px) {
      .close-button {
        display: none;
      }
    }

    /* Blocos da Sidebar */
    .profile-block {
      padding: 1.5rem 1rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      border-bottom: 1px solid var(--primary-blue);
      background-color: var(--primary-blue); /* Garante que o fundo seja a cor primária */
    }

    .profile-picture {
      width: 64px;
      height: 64px;
      background-color: var(--secondary-orange);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 0.5rem;
      border: 3px solid white;
    }

    /* Links de Navegação */
    .nav-link {
      padding: 0.75rem 1rem;
      border-radius: 0.5rem;
      transition: background-color 0.2s;
      font-weight: 500;
      color: white;
      text-decoration: none;
      display: block;
    }

    .nav-link:hover {
      background-color: var(--secondary-orange);
    }
    
    /* CONTEÚDO PRINCIPAL */
    .main-content {
      flex-grow: 1;
      padding: 2rem;
      overflow-y: auto;
      width: 100%; /* Ocupa todo o espaço restante */
    }
    
    /* Layout para Desktop (Ajusta o padding para compensar a sidebar) */
    @media (min-width: 768px) {
      .main-content {
        padding-left: 1rem; /* Ajuste se necessário para o conteúdo ficar melhor alinhado */
      }
    }

    /* Estilos dos Cards/Dashboard */
    .dashboard-section {
      margin-bottom: 2rem;
    }

    .section-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-gray);
      border-bottom: 2px solid var(--secondary-orange);
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
    }
    
    .card {
      padding: 1rem;
      margin-bottom: 1rem;
      border-radius: 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    /* Estilos para o Card de Grupo */
    .group-card {
      background-color: var(--primary-blue);
      color: white;
      padding: 1rem;
      border-radius: 0.5rem;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s;
    }

    .group-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }

    .group-name {
      font-weight: 700;
    }

    .group-status {
      font-size: 0.875rem;
      color: #add8e6; /* Azul mais claro para status */
    }

    /* Botões */
    .small-button, .big-button {
        border: none;
        cursor: pointer;
        outline: none;
    }
    .small-button {
        background-color: var(--secondary-orange);
        color: white;
        padding: 0.4rem 0.8rem;
        border-radius: 0.25rem;
        font-size: 0.875rem;
        font-weight: 600;
        transition: background-color 0.2s;
        align-self: flex-start;
    }
    .small-button:hover {
        background-color: #e37400; 
    }
    .big-button {
        background-color: var(--secondary-orange);
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        font-size: 1rem;
        font-weight: 700;
        transition: background-color 0.2s;
        box-shadow: 0 4px #b85e00; /* Sombra laranja escura */
    }
    .big-button:hover {
        background-color: #e37400; /* Laranja um pouco mais escuro no hover */
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnDestroy { // Classe principal renomeada para AppComponent
  // O signal é a forma moderna e reativa do Angular de gerenciar estados
  isSidebarOpen = signal(typeof window !== 'undefined' ? window.innerWidth >= 768 : true); 

  title = 'ohana-melhores-do-ano'; 

  links = [
    { name: 'Conta', path: '/conta' },
    { name: 'Grupos', path: '/grupos' },
    { name: 'Resultados', path: '/resultados' },
    { name: 'O Que É', path: '/oquee' },
    { name: 'Quem Somos', path: '/quemsomos' },
  ];

  constructor() {
    if (typeof window !== 'undefined') {
        // Adiciona listener para controle de responsividade da sidebar
        window.addEventListener('resize', this.handleResize);
    }
  }
  
  // Implementação do OnDestroy para remover o listener de evento
  ngOnDestroy() {
    if (typeof window !== 'undefined') {
        window.removeEventListener('resize', this.handleResize);
    }
  }

  handleResize = () => {
    // Em telas grandes (desktop), mantém a sidebar aberta.
    if (window.innerWidth >= 768) {
        this.isSidebarOpen.set(true); 
    }
    // Em telas menores, a sidebar pode ser fechada pelo toggleSidebar()
  }

  toggleSidebar() {
    this.isSidebarOpen.update(value => !value);
  }

  logout() {
    console.log('Usuário deslogado!');
    // Lógica de logout real aqui (chamar o serviço de autenticação)
  }
}