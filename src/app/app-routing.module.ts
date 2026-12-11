import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashboardComponent } from './component/home-dashboard/home-dashboard.component';
import { UserDashboardComponent } from './component/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './component/product-dashboard/product-dashboard.component';
import { FairComponent } from './component/fair/fair.component';

const route: Routes = [
  {
    path: 'home',
    component: HomeDashboardComponent
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'user',
    component: UserDashboardComponent
  },
  {
    path: 'product',
    component: ProductDashboardComponent
  },
  {
    path: 'fairs',
    component: FairComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(route)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
