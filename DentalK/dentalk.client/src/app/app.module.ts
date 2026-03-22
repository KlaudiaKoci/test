import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { AppointmentsComponent } from './appointments/appointments.component';
import { AuthGuard } from './guards/auth.guard';
import { NewsTickerComponent } from './news-ticker/news-ticker.component';

@NgModule({
  declarations: [
    AppComponent,
    AppointmentsComponent,
    LoginComponent,
    HomeComponent,
    NewsTickerComponent
    
  ],
  imports: [
    BrowserModule, HttpClientModule, AppRoutingModule, FormsModule
   
  ],
  providers: [AuthGuard],
  bootstrap: [AppComponent]
})
export class AppModule { }
