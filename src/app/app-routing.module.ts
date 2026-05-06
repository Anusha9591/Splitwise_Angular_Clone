import { NgModule } from '@angular/core';

import { RouterModule, Routes } from '@angular/router';
import { FriendsComponent } from './pages/friends/friends.component';
import { GroupDetailComponent } from './pages/group-detail/group-detail.component';
import { ExpenseCreateComponent } from './pages/expense-create/expense-create.component';
import { ActivityComponent } from './pages/activity/activity.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AppShellComponent } from './layout/app-shell/app-shell.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { OAuthSuccessComponent } from './auth/oauth-success/oauth-success.component';
import { AuthGuard } from './auth/auth.guard';
import { AddExpensePageComponent } from './pages/add-expense-page/add-expense-page.component';

const routes: Routes = [
  // AUTH (NO LAYOUT)
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'oauth-success', component: OAuthSuccessComponent },

  // APP (WITH LAYOUT + GUARD)
  {
    path: '',
    component: AppShellComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      { path: 'dashboard', component: DashboardComponent },

      { path: 'group/:id', component: GroupDetailComponent },

      { path: 'expense/new', component: ExpenseCreateComponent },

      // (optional later)
      { path: 'friends', component: FriendsComponent },
      { path: 'activity', component: ActivityComponent },
      {
        path: 'group/:id/add-expense',
        component: AddExpensePageComponent,
      },
    ],
  },

  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
