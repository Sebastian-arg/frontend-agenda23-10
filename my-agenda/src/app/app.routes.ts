import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // 👈 IMPORTANTE
import { HttpClientModule } from '@angular/common/http'; // 👈 para poder usar HttpClient


export const routes: Routes = [
  { path: '', component: LoginComponent },      // ruta raíz
  { path: 'login', component: LoginComponent }  // opcional, si querés tener /login
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }