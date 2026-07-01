import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './auth/register/register.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { AuthInterceptor } from './auth/auth.interceptor';
import { LoginComponent } from './auth/login/login.component';
import { OAuthSuccessComponent } from './auth/oauth-success/oauth-success.component';

import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';

import { GroupDetailComponent } from './pages/group-detail/group-detail.component';
import { ExpenseCreateComponent } from './pages/expense-create/expense-create.component';
import { FriendsComponent } from './pages/friends/friends.component';
import { ActivityComponent } from './pages/activity/activity.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { AppShellComponent } from './layout/app-shell/app-shell.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RouterModule } from '@angular/router';
import { GroupHeaderComponent } from './group/group-header/group-header.component';
import { GroupMembersComponent } from './group/group-members/group-members.component';
import { GroupExpensesComponent } from './group/group-expenses/group-expenses.component';
import { AddExpenseComponent } from './group/add-expense/add-expense.component';
import { AddExpensePageComponent } from './pages/add-expense-page/add-expense-page.component';
import { SplitOptionsComponent } from './group/split-options/split-options.component';
import { ExpenseDetailComponent } from './group/expense-detail/expense-detail.component';
import { GroupBalancesComponent } from './group/group-balances/group-balances.component';
import { GroupSettleComponent } from './group/group-settle/group-settle.component';
import { AddExpenseModalComponent } from './group/add-expense-modal/add-expense-modal.component';
import { GroupReportsComponent } from './group/group-reports/group-reports.component';
import { DashboardStatsComponent } from './dashboard/dashboard-stats/dashboard-stats.component';

@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent,
    OAuthSuccessComponent,
    AppComponent,

    // layout
    AppShellComponent,
    SidebarComponent,

    // pages
    DashboardComponent,
    GroupDetailComponent,
    ExpenseCreateComponent,
    FriendsComponent,
    ActivityComponent,
    GroupHeaderComponent,
    GroupMembersComponent,
    GroupExpensesComponent,
    AddExpenseComponent,
    AddExpensePageComponent,
    SplitOptionsComponent,
    ExpenseDetailComponent,
    GroupBalancesComponent,
    GroupSettleComponent,
    AddExpenseModalComponent,
    GroupReportsComponent,
    DashboardStatsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    FormsModule,
    RouterModule,
  ],

  exports: [AddExpenseComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
