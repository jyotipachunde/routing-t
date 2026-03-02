import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/models/products';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-productdash',
  templateUrl: './productdash.component.html',
  styleUrls: ['./productdash.component.scss']
})
export class ProductdashComponent implements OnInit {
  arr!: Iproduct[]
  selectedproductid!:string

  constructor(
    private _prodservice: ProductsService,
    private routes: ActivatedRoute,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.getproduct()



    this._prodservice.forfirstactivesub$.subscribe({
      next: res => {
        setTimeout(() => {
          if (res) {
          this.selectedproductid=this.arr[0].prodid
            this._router.navigate([this.arr[0].prodid], {
              relativeTo: this.routes,
              queryParams: {
                ur: this.arr[0].prodid
              }
            }
            )
            //  this.selecteduser()
            // this.selectedproductid=this.users[0].userId
          }
        })
      }
    })
  }

  getproduct() {
    this._prodservice.ferchproducts().subscribe(res => {
      console.log(res)
      this.arr = res
      console.log(res[0])

       this.selectedproductid=res[0].prodid
      this._router.navigate([res[0].prodid],
        {
          relativeTo: this.routes,
          queryParams: { canreturn: res[0].canreturn }
        }
      )

    })
  }

}
