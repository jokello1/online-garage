import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'owner',
    loadChildren: () => import('./features/owner/owner.module').then(m => m.OwnerModule),
    canActivate: [AuthGuard],
    data: { roles: ['owner'] }
  },
  {
    path: 'workshop',
    loadChildren: () => import('./features/workshop/workshop.module').then(m => m.WorkshopModule),
    canActivate: [AuthGuard],
    data: { roles: ['workshop'] }
  },
  {
    path: 'qa',
    loadChildren: () => import('./features/qa/qa.module').then(m => m.QaModule),
    canActivate: [AuthGuard],
    data: { roles: ['qa'] }
  },
  {
    path: '',
    redirectTo: '/auth/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/auth/login'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }