import { Component, OnInit } from '@angular/core';
import { MatDialogConfig,MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iuser } from 'src/app/models/users';
import { UsersService } from 'src/app/services/users.service';
import { GetcComponent } from '../getc/getc.component';
//import { filter } from 'rxjs/internal/operators/filter';
import { switchMap } from 'rxjs/internal/operators/switchMap';
import { filter } from 'rxjs/internal/operators/filter';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-usersdetail',
  templateUrl: './usersdetail.component.html',
  styleUrls: ['./usersdetail.component.scss']
})
export class UsersdetailComponent implements OnInit {
uid!:string
ob!:Iuser
 

  constructor(
    private router:Router,
    private routes:ActivatedRoute,
    private userservice:UsersService,
     private _dialog: MatDialog,
  private _snackbar: MatSnackBar,
  ) { }

  ngOnInit(): void {
  this.routes.snapshot.paramMap.get('userId')
  this.routes.params.subscribe(res=>{
    console.log(res)
    this.uid=res['id']
  
    })


     this.getuserobj()

  

  }


   getuserobj(){
  this.routes.snapshot.paramMap.get('userId')
  this.routes.params.subscribe(res=>{
    console.log(res)
    this.uid=res['id']
    console.log(this.uid)
    this.userservice.getuserbyid(this.uid).subscribe({
      next:res=>{
        console.log(res)
        this.ob=res
      },
       error:err=>{
        console.log(err)
      }
    })
  })
}

  
  

  
   ondelete(ob: Iuser) {
    let config = new MatDialogConfig();
    config.data = `Are you sure to delete this user with id ${this.uid}`;
    config.disableClose = true;
    this._dialog.open(GetcComponent, config).afterClosed()
      .pipe(
        filter(p => p),
        switchMap(async () => this.userservice.removeuser(ob.userId))
      ).subscribe({
        next: res => {
          console.log(res)
          this.router.navigate(['users']);
          this.userservice.usersub$.next(true)
          this._snackbar.open(`removed successfully successfully ${this.uid}`, 'ok')

        },
        error: err => {
          console.log(err)
        }
      })


  }




  
}
