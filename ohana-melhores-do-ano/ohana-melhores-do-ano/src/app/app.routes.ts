import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { GruposComponent } from './pages/grupos/grupos.component';
import { ContaComponent } from './pages/conta/conta.component'; 
// Componentes que você pode precisar


// Importa o Auth Guard. ESSENCIAL para proteger as rotas!
//import { authGuard } from './guards/auth.guard'; 
import { ResultadoComponent } from './pages/resultado/resultado.component';
import { WhoWeAreComponent } from './pages/quemsomos/quemsomos.component';
import { WhatIsComponent } from './pages/oquee/oquee.component';
import {Registration } from './pages/cadastro/cadastro.component';

export const routes: Routes = [

  {path:'cadastro', component: Registration},
  // 1. Rota de Redirecionamento (Mapeia a raiz para /home)
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  
  // 2. Rotas Protegidas: O 'canActivate' ativa o Guard
  // Se o usuário tentar acessar essas rotas, o authGuard será chamado primeiro.
  { 
    path: 'home', 
    component: HomeComponent,
// canActivate: [authGuard] // Somente usuários logados podem acessar
  },
  { 
    path: 'grupos', 
    component: GruposComponent,
//    canActivate: [authGuard] // Somente usuários logados podem acessar
  },
  { 
    path: 'conta', 
    component: ContaComponent,
//canActivate: [authGuard] // Somente usuários logados podem acessar
  },
  { 
    path: 'resultados', 
    component: ResultadoComponent,
    //canActivate: [authGuard] 
  },
  { path: 'oquee',
    component: WhatIsComponent,
    //canActivate: [authGuard]
  },
  { path: 'quemsomos',
     component: WhoWeAreComponent, 
    //canActivate:[authGuard]
  },


  // 3. Rotas Públicas (Acessíveis a todos)
  { path: 'login', component: LoginComponent },
  

  // 4. Rota Curinga (Redireciona qualquer URL não reconhecida para /home)
  { path: '**', redirectTo: '/home' }
];