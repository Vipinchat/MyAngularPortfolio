import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { importProvidersFrom } from '@angular/core';
import { routes } from './app/app.routes';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { provideRouter, provideRoutes } from '@angular/router';


bootstrapApplication(App, {providers:[
provideRouter(routes),
importProvidersFrom(HttpClientModule,FormsModule,ReactiveFormsModule)
]})
  .catch((err) => console.error(err));
