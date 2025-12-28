import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './auth/signup/signup.component';
import { HomeComponent } from './home/home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { UserHomeComponent } from './user/user-home/user-home.component';

//const routes: Routes = [
//  { path: '', redirectTo: 'signup', pathMatch: 'full' },
//  { path: 'signup', component: SignupComponent }
//];

const routes: Routes = [
  { path: '', component: HomeComponent },        // ✅ DEFAULT
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent }, 
   { path: 'user-home', component: UserHomeComponent }, 
  { path: '**', redirectTo: '' }                  // fallback
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
