import { Component, OnInit } from '@angular/core';
import { FormGroup,FormControl,Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from 'src/app/services/products.service';

@Component({
  selector: 'app-productform',
  templateUrl: './productform.component.html',
  styleUrls: ['./productform.component.scss']
})
export class ProductformComponent implements OnInit {
  prodform!:FormGroup;
  isineditmode:boolean=false

  editiod:string=''

  constructor(
    private rotes:ActivatedRoute,
    private _prodservice:ProductsService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this.createform();
    this.onSubmit();


    this.rotes.paramMap.subscribe(res=>{
    console.log(res.get('id'))
    this.editiod=res.get('id') as string
    this._prodservice.oneditid(this.editiod).subscribe(res=>{
      console.log(res)
      if(res){
        this.isineditmode=true
          this.prodform.patchValue( res)
      }
      
    })
  })
  }


  createform(){
    this.prodform=new FormGroup({
     name:new FormControl(null,[Validators.required]),
      status:new FormControl('Dispatched',[Validators.required]),
      canreturn:new FormControl(1,[Validators.required])
    })
  }

  get f(){
   return this.prodform.controls
  }

  onSubmit(){
    if(this.prodform.valid){
        let obj={
          prodid:Date.now().toString(),
          ...this.prodform.value
        }
        console.log(obj)
        this._prodservice.addproduct(obj).subscribe(res=>{
          console.log(res)
          this._router.navigate([`/products/${res.prodid}`],
            {relativeTo:this.rotes,
              queryParams:{
                canreturn:res.canreturn
              }

            })
        })
    }
   console.log(this.prodform.value)
  }






  onUpdate(){
    if(this.prodform.valid){
      let obj={
        prodid:this.editiod,
        ...this.prodform.value
      }
      console.log(obj)
      this._prodservice.updateproduct(obj).subscribe(
        {next:res=>{
        console.log(res)
        this._router.navigate([`/products/${this.editiod}`],
          {
            queryParams:{
              canreturn:res.canreturn
            }
          }
        )
        this.isineditmode=false
        },
        error:err=>{
          console.log(err)
        }
      })


  }

}

}
