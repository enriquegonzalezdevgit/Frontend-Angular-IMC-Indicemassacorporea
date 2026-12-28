import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ErrorPageComponent } from './shared/error-page/error-page.component';

const routes: Routes = [
  {
    path: 'personal',
    loadChildren: () => import('./personal/personal.module').then(m=> m.PersonalModule)
  },
  {
    path: '404',
    component: ErrorPageComponent
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'personal/listado'
  },
  {
    path: '**',
    redirectTo: '404'
  }
]



@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AppRoutingModule { }
