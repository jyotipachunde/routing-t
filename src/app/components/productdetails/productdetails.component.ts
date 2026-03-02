import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/products';
import { ProductsService } from 'src/app/services/products.service';
import { MatDialogConfig,MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { GetcComponent } from '../getc/getc.component';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.scss']
})
export class ProductdetailsComponent implements OnInit {
pid!:string;
obj!:Iproduct

  constructor(
    private _prodservice:ProductsService,
    private routes:ActivatedRoute,
    private _router:Router,
    private _matdialog:MatDialog,
    private _snackbar:MatSnackBar
  ) { }

  ngOnInit(): void {
  this.routes.params.subscribe({
    next:(res:any)=>{
      console.log(res.id)
      this.pid=res.id
       this._prodservice.fetchpropductbyid(this.pid).subscribe(res=>{
      console.log(res)
      this.obj=res
      })

    }
  })


  this.fetchproduct()


  }

  fetchproduct(){
    this._prodservice.fetchpropductbyid(this.pid).subscribe(res=>{
      console.log(res)
      this.obj=res
    })




}

edit(obj:Iproduct){
  this._router.navigate(['edit'],
  {
    relativeTo:this.routes,
    queryParams:{canreturn:obj.canreturn}
  })


}


  ondelete(obj:Iproduct){
  const config = new MatDialogConfig();
  config.data=`are you Sure to delete this product with name ${obj.name}`
  config.disableClose=true
  this._matdialog.open(GetcComponent,config).afterClosed()
.subscribe({
  next:res=>{
    console.log(res)
    if(res){
      this._prodservice.removeprod(obj.prodid).subscribe({
        next:res=>{
          this._snackbar.open('deleted successfully' ,'ok')
          this._prodservice.forfirstactivesub$.next(true)
        }
      })
    }
  }
}) 
}


}




