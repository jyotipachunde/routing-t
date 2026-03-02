import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router'
import { UsersdashComponent } from './components/usersdash/usersdash.component';
import { ProductdashComponent } from './components/productdash/productdash.component';
import { UsersdetailComponent } from './components/usersdetail/usersdetail.component';
import { UsersformComponent } from './components/usersform/usersform.component';
import { ProductformComponent } from './components/productform/productform.component';
import { ProductdetailsComponent } from './components/productdetails/productdetails.component';
import { HomeComponent } from './components/home/home.component';
import { FairsComponent } from './components/fairs/fairs.component';


const Routes: Routes = [
    {
        path: 'users',
        component: UsersdashComponent,
        children: [
            {
                path: 'add',
                component: UsersformComponent
            },
            {
                path: ':id',
                component: UsersdetailComponent
            },
            {
                path: ':id/edit',
                component: UsersformComponent
            },
        ]
    },
    {
        path: 'products',
        component: ProductdashComponent,
        children: [
            {
                path: 'add',
                component: ProductformComponent
            },
            {
                path: ':id',
                component: ProductdetailsComponent
            },
            {
                path: ':id/edit',
                component: ProductformComponent
            }
        ]
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'fairs',
        component: FairsComponent
    },
    {
        path: '**',
        component: HomeComponent
    },
]


@NgModule({
    imports: [RouterModule.forRoot(Routes)],
    exports: [RouterModule]
})

export class AppRoutingModule { }