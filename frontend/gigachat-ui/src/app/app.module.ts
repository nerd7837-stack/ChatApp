import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { SignupComponent } from './auth/signup/signup.component';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './home/home/home.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { LatestFeedbackComponent } from './home/latest-feedback/latest-feedback.component';
import { LoginComponent } from './auth/login/login.component';
import { UserHomeComponent } from './user/user-home/user-home.component'; 

@NgModule({
  declarations: [
    AppComponent,
    SignupComponent,
    HomeComponent,
    NavbarComponent,
    LatestFeedbackComponent,
    LoginComponent,
    UserHomeComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,          
    HttpClientModule,
    AppRoutingModule 
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
