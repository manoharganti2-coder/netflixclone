import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { IndianTvComediesComponent } from './navigating_components/indian-tv-comedies/indian-tv-comedies.component';
import { KDramasComponent } from './navigating_components/k-dramas/k-dramas.component';
import { HttpClientModule } from '@angular/common/http';
import { ThrillerMoviesComponent } from './navigating_components/thriller-movies/thriller-movies.component';
import { ActionMoviesComponent } from './navigating_components/action-movies/action-movies.component'
@NgModule({
  declarations: [
    AppComponent,
    IndianTvComediesComponent,
    KDramasComponent,
    ThrillerMoviesComponent,
    ActionMoviesComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
