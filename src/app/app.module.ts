import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http'
import {MatCardModule} from'@angular/material/card'
import {MatChipsModule} from'@angular/material/chips'
import {MatButtonModule} from'@angular/material/button';
import {MatDialogModule} from'@angular/material/dialog'
import {MatSnackBarModule} from'@angular/material/snack-bar'


import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UsersdashComponent } from './components/usersdash/usersdash.component';
import { UsersdetailComponent } from './components/usersdetail/usersdetail.component';
import { UsersformComponent } from './components/usersform/usersform.component';
import { ProductdashComponent } from './components/productdash/productdash.component';
import { AppRoutingModule } from './app-routing.module';
import { GetcComponent } from './components/getc/getc.component';
import { ProductdetailsComponent } from './components/productdetails/productdetails.component';
import { ProductformComponent } from './components/productform/productform.component';
import { FairsComponent } from './components/fairs/fairs.component';
import { HomeComponent } from './components/home/home.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    UsersdashComponent,
    UsersdetailComponent,
    UsersformComponent,
    ProductdashComponent,
    GetcComponent,
    ProductdetailsComponent,
    ProductformComponent,
    FairsComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
