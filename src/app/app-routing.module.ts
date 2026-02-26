import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router'
import { UsersdashComponent } from './components/usersdash/usersdash.component';
import { ProductdashComponent } from './components/productdash/productdash.component';
import { UsersdetailComponent } from './components/usersdetail/usersdetail.component';
import { UsersformComponent } from './components/usersform/usersform.component';


const Routes: Routes = [
    {
        path: 'users',
        component: UsersdashComponent
    },
    {
        path: 'products',
        component: ProductdashComponent
    },
     {
        path: 'users/add',
        component: UsersformComponent
    },
    {
        path: 'users/:id',
        component: UsersdetailComponent
    },
    {
        path: 'users/:id/edit',
        component: UsersformComponent
    }
]


@NgModule({
    imports: [RouterModule.forRoot(Routes)],
    exports: [RouterModule]
})

export class AppRoutingModule { }