import { Routes } from '@angular/router';

import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';

import { OwnerDashboardComponent } from './components/owner/owner-dashboard/owner-dashboard.component';
import { CreateProjectComponent } from './components/owner/create-project/create-project.component';
import { CreateIssueComponent } from './components/owner/create-issue/create-issue.component';
import { IssueDetailsComponent } from './components/owner/issue-details/issue-details.component';

import { AuthGuard } from './services/guard.guard';
import { AssigneeDashboardComponent } from './components/assignee/assignee-dashboard/assignee-dashboard.component';
import { AssigneeIssueDetailsComponent } from './components/assignee/assignee-issue-details/assignee-issue-details.component';
import { AssigneeLayoutComponent } from './components/assignee/assignee-layout/assignee-layout.component';

export const routes: Routes = [

  // PUBLIC ROUTES
  { path: '', component: LoginComponent },
  { path: 'signup', component:  SignupComponent},

  // 🔐 PROTECTED OWNER AREA
  {
    path: 'owner',
    canActivate: [AuthGuard],
    children: [

      { path: 'dashboard', component: OwnerDashboardComponent },

      { path: 'create-project', component: CreateProjectComponent },

      { path: 'create-issue', component: CreateIssueComponent },

      { path: 'issue/:id', component: IssueDetailsComponent },

      // default owner route → dashboard
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

    ]

  },
  // 🔐 PROTECTED ASSIGNEE AREA
  {path: 'assignee',component: AssigneeLayoutComponent, canActivate: [AuthGuard], children: [
    { path: 'dashboard', component: AssigneeDashboardComponent },
    { path: 'issue/:id', component: AssigneeIssueDetailsComponent },
    // default assignee route → dashboard
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
  ] },

  // fallback route
  { path: '**', redirectTo: '' }

];